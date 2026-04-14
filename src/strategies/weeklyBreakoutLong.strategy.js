function createInitialState() {
  return {
    longWaitingRetest: false,
    longRetestDetected: false,
    trackedLongLevel: null,
    longBreakoutBarIndex: null,
    longRetestBarIndex: null
  };
}

function sma(values) {
  if (!values.length) return null;
  const sum = values.reduce((acc, value) => acc + Number(value || 0), 0);
  return sum / values.length;
}

function getPreviousWeekHigh(weeklyBars) {
  if (!Array.isArray(weeklyBars) || weeklyBars.length < 2) {
    return null;
  }

  const prevWeek = weeklyBars[weeklyBars.length - 2];
  return Number(prevWeek.high);
}

function calculateAvgVolume(bars, volumeLen) {
  if (!Array.isArray(bars) || bars.length < volumeLen) {
    return null;
  }

  const slice = bars.slice(-volumeLen);
  return sma(slice.map((bar) => Number(bar.volume)));
}

function resetLongState(state) {
  state.longWaitingRetest = false;
  state.longRetestDetected = false;
  state.trackedLongLevel = null;
  state.longBreakoutBarIndex = null;
  state.longRetestBarIndex = null;
}

function evaluateLongSignal(params) {
  const { bars, weeklyBars, state, config } = params;

  if (!Array.isArray(bars) || bars.length < 2) {
    return { signal: null, events: [], state };
  }

  const currentBar = bars[bars.length - 1];
  const prevBar = bars[bars.length - 2];

  const weekHigh = getPreviousWeekHigh(weeklyBars);
  const avgVolume = calculateAvgVolume(bars, config.volumeLen);

  const currentClose = Number(currentBar.close);
  const currentOpen = Number(currentBar.open);
  const currentLow = Number(currentBar.low);
  const currentVolume = Number(currentBar.volume);
  const prevHigh = Number(prevBar.high);
  const prevClose = Number(prevBar.close);

  const volumeOk =
    !config.useVolumeFilter ||
    (avgVolume !== null && currentVolume > avgVolume);

  const events = [];
  let signal = null;

  if (weekHigh === null) {
    return { signal, events, state };
  }

  const longLevel = weekHigh;
  const longBreakoutBuffer = longLevel * config.breakoutBufferPct / 100;
  const longRetestTolerance = longLevel * config.retestTolerancePct / 100;
  const longInvalidationBuff = longLevel * config.invalidationPct / 100;

  const longBreakoutCondition =
    currentClose > longLevel + longBreakoutBuffer &&
    prevClose <= longLevel + longBreakoutBuffer;

  if (!state.longWaitingRetest && longBreakoutCondition && volumeOk) {
    state.longWaitingRetest = true;
    state.longRetestDetected = false;
    state.trackedLongLevel = longLevel;
    state.longBreakoutBarIndex = Number(currentBar.index);
    state.longRetestBarIndex = null;
    events.push('LONG_BREAKOUT');
  }

  if (state.longWaitingRetest && state.trackedLongLevel !== null) {
    const trackedLongLevel = Number(state.trackedLongLevel);
    const barsFromBreakout = Number(currentBar.index) - Number(state.longBreakoutBarIndex);

    const longCancelByTimeout =
      barsFromBreakout > config.maxBarsToRetest && !state.longRetestDetected;

    const longCancelByFailure =
      currentClose < trackedLongLevel - longInvalidationBuff;

    if (longCancelByTimeout || longCancelByFailure) {
      resetLongState(state);
      events.push('LONG_CANCEL');
    } else {
      const longRetestConditionWick =
        !state.longRetestDetected &&
        Number(currentBar.index) > Number(state.longBreakoutBarIndex) &&
        currentLow <= trackedLongLevel + longRetestTolerance &&
        currentClose >= trackedLongLevel - longInvalidationBuff;

      const longRetestConditionClose =
        !state.longRetestDetected &&
        Number(currentBar.index) > Number(state.longBreakoutBarIndex) &&
        currentClose <= trackedLongLevel + longRetestTolerance &&
        currentClose >= trackedLongLevel - longInvalidationBuff;

      const longRetestCondition =
        config.retestMode === 'Wick Or Close Zone'
          ? longRetestConditionWick
          : longRetestConditionClose;

      if (longRetestCondition) {
        state.longRetestDetected = true;
        state.longRetestBarIndex = Number(currentBar.index);
        events.push('LONG_RETEST');
      }

      if (state.longRetestDetected) {
        const barsFromRetest =
          Number(currentBar.index) - Number(state.longRetestBarIndex);

        const longBullishCandleConfirm =
          currentClose > currentOpen &&
          currentClose > trackedLongLevel &&
          currentLow >= trackedLongLevel - longInvalidationBuff;

        const longStructureConfirm =
          currentClose > prevHigh &&
          currentClose > trackedLongLevel;

        const longConfirmationOk =
          config.confirmationMode === 'Structure'
            ? longStructureConfirm
            : longBullishCandleConfirm;

        const longCancelAfterRetest =
          currentClose < trackedLongLevel - longInvalidationBuff ||
          barsFromRetest > config.maxBarsToConfirm;

        if (longCancelAfterRetest) {
          resetLongState(state);
          events.push('LONG_CANCEL');
        } else if (
          Number(currentBar.index) > Number(state.longRetestBarIndex) &&
          longConfirmationOk &&
          volumeOk
        ) {
          signal = 'BUY';
          resetLongState(state);
          events.push('BUY_SIGNAL');
        }
      }
    }
  }

  return { signal, events, state };
}

module.exports = {
  createInitialState,
  evaluateLongSignal
};