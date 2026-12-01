// unknown /api URL (the 404 page itself is in client/src/pages/NotFound.jsx)
exports.error404 = (req, res, next)=>{
    res.status(404).json({ redirect: "/404" })
}
