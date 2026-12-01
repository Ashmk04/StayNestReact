const Booking = require('../models/booking');
const Home = require('../models/home');
const User = require('../models/user');

exports.getStayNest = async (req, res, next) => {

    Home.find().then((registeredHomes)=>{
        res.json({
            registeredHomes
        })
    })
}

exports.getStayNestHomes = (req, res, next) => {
    Home.find().then((registeredHomes) => {
        res.json({
            registeredHomes
        })
    })
}

exports.getbookings = async (req, res, next) => {
    try {

        const bookings = await Booking.find({
            guest: req.user._id
        })
        .populate("home")
        .sort({ checkIn: 1 })
        .lean();

        // dates are formatted on the server, same as before
        res.json({
            bookings: bookings.map((booking) => ({
                ...booking,
                checkInText: new Date(booking.checkIn).toLocaleDateString(),
                checkOutText: new Date(booking.checkOut).toLocaleDateString()
            }))
        });

    } catch (error) {
        next(error);
    }
}

exports.postbookingCancel = async (req, res, next) =>{
    try{
        const bookingId = req.params.id
        console.log(bookingId)

        const booking = await Booking.findOne({
            _id: req.params.id,
            guest: req.user._id
        })

        if(!booking){
            return res.json({ redirect: "/404" })
        }

        if(booking.status === "cancelled"){
            return res.json({ redirect: "/my-bookings" });
        }

        booking.status = "cancelled"

        await booking.save()

        res.json({ redirect: "/my-bookings" })

    }catch(err){
        next(err)
    }
}

exports.getbookingForm = async (req, res, next) => {
    const homeId = req.params.id
    await Home.findById(homeId).then((home)=>{
        if(!home){
            return res.json({ redirect: "/404" })
        }
        res.json({
            home
        })
    })
}

exports.postbookingForm = async (req, res, next) => {
    try{
        const {homeId, checkIn, checkOut} = req.body
        const home = await Home.findById(homeId)
            if(!home){
                return res.json({ redirect: "/404" })
            }
            const start = new Date(checkIn)
            const end = new Date(checkOut)

            const today = new Date();
            today.setHours(0, 0, 0, 0);


            if(start < today){
                 return res.status(400).json({
                    home,
                    errorMessages: [
                        "Check-in date cannot be in the past."
                    ]
                })
            }

            if(end <= start){
                return res.status(400).json({
                    home,
                    errorMessages: ["Check-out must be after check-in"]
                })
            }

            const existingBooking = await Booking.findOne({
                home: homeId,
                status: "confirmed",
                checkIn: {$lt: end},
                checkOut: {$gt: start}
            })

            if(existingBooking){
                return res.status(400).json({
                    home,
                    errorMessages: ["This home is already booked for the selected dates."]
                })
            }

            const millisecondsPerDay = 1000 * 60 * 60 * 24

            const nights = Math.ceil( (end - start) / millisecondsPerDay )

            const totalPrice = nights * home.price

            const booking = await Booking.create({
                home: homeId,
                guest: req.user._id,

                homeTitle: home.houseName,
                homePrice: home.price,
                homeImage: home.image,
                homeLocation: home.location,

                checkIn: start,
                checkOut: end,
                nights,
                totalPrice,
                status: "confirmed"
            });

            res.json({ redirect: `/bookings/booking-confirmation/${booking._id}` });

        }catch(err){
            next(err)
    }
}

exports.getBookingConfirmation = async (req, res, next) => {
    try {
        const booking = await Booking.findOne({
            _id: req.params.bookingId,
            guest: req.user._id
        })
        .populate("home")
        .populate("guest", "firstName lastName email")
        .lean();

        if (!booking) {
            return res.status(404).send("Booking not found");
        }

        // the booked home was deleted by the host: show a server error, same as before
        if (!booking.home) {
            return next(new Error("Booked home no longer exists"));
        }

        res.json({
            booking: {
                ...booking,
                checkInText: booking.checkIn.toDateString(),
                checkOutText: booking.checkOut.toDateString()
            }
        });

    } catch (error) {
        next(error);
    }
};

exports.getfavHomes = async (req, res, next) => {
    const user = await User.findById(req.user._id).select("-password").populate("favourites").lean()
    res.json({
        favouriteHomes: user.favourites
    })
}

exports.postfavourites = async (req, res, next) => {
    if (!req.isLoggedin) {
        return res.status(401).json({ redirect: "/login" });
    }
    const homeId = req.body.id
    await User.findByIdAndUpdate(req.user._id,{
        $addToSet:{
            favourites: homeId
        }
    })
    res.json({ redirect: "/favHomes" })
}

exports.postdeleteFavouriteHome = async (req, res, next)=>{
    try{
        const homeId= req.params.id
        await User.findByIdAndUpdate(req.user._id,{
            $pull:{
                favourites: homeId
            }
        })
        res.json({ redirect: "/favHomes" })
    } catch(err){
        next(err)
    }
}

exports.gethomeDetails = (req, res, next) => {
    const homeId = req.params.id
    Home.findById(homeId).then(home=>{
        if(!home){
            return res.json({ redirect: "/StayNestHomes" })
        }
        res.json({
            home
        })
    }).catch(err=>{
        // the id in the URL is not valid: go back to the homes list
        console.log(err.message)
        res.json({ redirect: "/StayNestHomes" })
    })
}


