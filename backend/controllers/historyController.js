const SearchHistory = require("../models/SearchHistory");

// GET /api/history — Get user's search history
const getHistory = async (req, res) => {
  try {
    const history = await SearchHistory.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(50);

    res.status(200).json({
      success: true,
      count: history.length,
      data: history,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch history",
      error: error.message,
    });
  }
};

// DELETE /api/history/:id — Delete a single history entry
const deleteHistoryEntry = async (req, res) => {
  try {
    const entry = await SearchHistory.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!entry) {
      return res.status(404).json({
        success: false,
        message: "History entry not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "History entry deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete history entry",
      error: error.message,
    });
  }
};

// DELETE /api/history — Clear all history for user
const clearHistory = async (req, res) => {
  try {
    await SearchHistory.deleteMany({ userId: req.userId });

    res.status(200).json({
      success: true,
      message: "All history cleared",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to clear history",
      error: error.message,
    });
  }
};

module.exports = { getHistory, deleteHistoryEntry, clearHistory };
