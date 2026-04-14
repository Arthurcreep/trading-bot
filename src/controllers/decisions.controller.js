const decisionLogsRepository = require('../repositories/decisionLogs.repository');

async function getDecisions(req, res, next) {
  try {
    const limit = req.query.limit ? Number(req.query.limit) : 100;
    const data = await decisionLogsRepository.findRecent(limit);

    res.json({
      ok: true,
      count: data.length,
      data
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getDecisions
};