import Task from "../models/Task.js";

export const getDashboardStats = async (request, response, next) => {
  try {
    const userId = request.user._id;
    const now = new Date();
    const upcomingEnd = new Date(now);
    upcomingEnd.setDate(upcomingEnd.getDate() + 7);

    const [
      total,
      pending,
      inProgress,
      completed,
      overdue,
      upcoming,
      recent,
    ] = await Promise.all([
      Task.countDocuments({ user: userId }),
      Task.countDocuments({ user: userId, status: "Pending" }),
      Task.countDocuments({ user: userId, status: "In Progress" }),
      Task.countDocuments({ user: userId, status: "Completed" }),
      Task.countDocuments({
        user: userId,
        status: { $ne: "Completed" },
        dueDate: { $lt: now },
      }),
      Task.find({
        user: userId,
        status: { $ne: "Completed" },
        dueDate: { $gte: now, $lte: upcomingEnd },
      })
        .sort({ dueDate: 1 })
        .limit(5),
      Task.find({ user: userId }).sort({ createdAt: -1 }).limit(5),
    ]);

    response.status(200).json({
      success: true,
      data: {
        summary: {
          total,
          pending,
          inProgress,
          completed,
          overdue,
          completionPercentage: total === 0 ? 0 : Math.round((completed / total) * 100),
        },
        upcoming,
        recent,
      },
    });
  } catch (error) {
    next(error);
  }
};
