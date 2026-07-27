function validatePackage(req,res,next){
    const{
        packageName,
        location, 
        days,
        price,
        availableSeats
    } = req.body;

    if(! packageName){
        return 
        res.status(400).json
        ({msg:"Package Name is required"});

    }

    if(!location){
        return 
        res.status(400).json({
            msg:"location is required"
        });
    }

    if(days <= 0){
        return res.status(400).json({
            msg:"Days greater than zero"
        })
        }

   next();

    }

    module.exports = validatePackage;