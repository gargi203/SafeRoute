import Contact from "../models/Contact.js";

// ADD CONTACT
export const addContact = async (req, res) => {

  const { userId, name, phone } = req.body;

  try {

    const contact = await Contact.create({
      user: userId,
      name,
      phone,
    });

    res.status(201).json(contact);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

// GET CONTACTS
export const getContacts = async (req, res) => {

  try {

    const contacts = await Contact.find({
      user: req.params.userId,
    });

    res.json(contacts);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

// DELETE CONTACT
export const deleteContact = async (req, res) => {

  try {

    await Contact.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Contact deleted",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};