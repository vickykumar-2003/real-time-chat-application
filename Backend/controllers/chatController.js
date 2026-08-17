export const getHealth = (req, res) => {
    res.status(200).json({ status: 'ok', message: 'Server is healthy' });
};

export const getChatInfo = (req, res) => {
    res.status(200).json({
        success: true,
        data: {
            room: "general",
            type: "real-time-chat",
            message: "Chat is powered by Socket.IO"
        }
    });
};
