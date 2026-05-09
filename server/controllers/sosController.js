import SOS from "../models/SOS.js";

import twilio from "twilio";



// CREATE SOS
export const createSOS = async (req, res) => {

  try {
    const client = twilio(
      process.env.TWILIO_SID,
      process.env.TWILIO_AUTH_TOKEN
    );


    // Save SOS in MongoDB
    const sos = await SOS.create({

      user: req.body.userId,

      location: req.body.location,

    });

    // Send SMS
    await client.messages.create({

      body: `🚨 SOS Alert Triggered!\nLocation: ${req.body.location}`,

      from: process.env.TWILIO_PHONE,

      to: "+917683019371",

    });

    res.status(201).json({
      message: "SOS Sent Successfully",
      sos,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

// GET USER SOS ALERTS
export const getSOSAlerts = async (req, res) => {

  try {

    const alerts = await SOS.find({
      user: req.params.userId,
    }).sort({ createdAt: -1 });

    res.json(alerts);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};