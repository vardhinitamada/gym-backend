const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

const connectToDB = async () => {
    try {
        await mongoose.connect("mongodb+srv://hvardhini53:smily13@cluster0.cxllw0w.mongodb.net/gymDirectoryDB?appName=Cluster0");
        console.log("Database connected...");
    } catch (error) {
        console.log("Database not connected...", error);
    }
};

connectToDB();

const memberSchema = mongoose.Schema({
    memberId: String,
    name: String,
    age: Number,
    gender: String,
    membershipPlan: String,
    inactive: Boolean,
    joinedAt: Date,
    phoneNumber: String
});

const MembersModel = mongoose.model("Members", memberSchema);

app.get("/", (req, res) => {
    res.send("Gym Member Directory Server is Running...");
});

app.post("/create/member", async (req, res) => {
    const newMember = new MembersModel({
        memberId: req.body.memberId,
        name: req.body.name,
        age: req.body.age,
        gender: req.body.gender,
        membershipPlan: req.body.membershipPlan,
        inactive: req.body.inactive,
        joinedAt: req.body.joinedAt,
        phoneNumber: req.body.phoneNumber
    });

    await newMember.save();
    res.send(newMember);
});

app.get("/all/members", async (req, res) => {
    const allMembers = await MembersModel.find();
    res.send(allMembers);
});

app.get("/get/member/byid", async (req, res) => {
    try {
        const findMember = await MembersModel.findOne({
            memberId: req.body.memberId
        });

        if (!findMember) {
            return res.status(404).send("Member not found.");
        }

        res.send(findMember);
    } catch (error) {
        res.status(500).send("Error");
    }
});

app.put("/update/member", async (req, res) => {
    const updateMember = await MembersModel.updateOne(
        { memberId: req.body.memberId },
        {
            name: req.body.name,
            age: req.body.age,
            gender: req.body.gender,
            membershipPlan: req.body.membershipPlan,
            phoneNumber: req.body.phoneNumber
        }
    );

    if (updateMember.matchedCount === 0) {
        return res.send("Member not found.");
    }

    res.send(updateMember);
});

app.patch("/update/inactive", async (req, res) => {
    const updateInactive = await MembersModel.updateOne(
        { memberId: req.body.memberId },
        { inactive: req.body.inactive }
    );

    if (updateInactive.matchedCount === 0) {
        return res.send("Member not found.");
    }

    res.send("Membership status updated.");
});

app.delete("/delete/member", async (req, res) => {
    const deleteMember = await MembersModel.deleteOne({
        memberId: req.body.memberId
    });

    if (deleteMember.deletedCount === 0) {
        return res.send("Member not found.");
    }

    res.send(deleteMember);
});

app.listen(8000, () => {
    console.log("Server is running on port 8000");
});