const uploadResume = (req, res) => {
    console.log(req.file);

    return res.status(200).json({
        success: true,
        message: "Resume uploaded successfully"
    });
}

export { uploadResume };