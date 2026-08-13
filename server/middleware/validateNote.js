
function validateNote(req, res, next){
    const {title, content} = req.body;
    if (!title || !title.trim()){
        return res.status(400).json({
            message: "title is required"
        });
    }
    if(!content || !content.trim()){
        return res.status(400).json({
            message: "content required"
        });
    }
    if (title.length > 100){
        return res.status(400).json({
            message: "title cannot exceed 100 characters"
        });
    }
    next();
}
module.exports = validateNote;