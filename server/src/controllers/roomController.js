import Room from "../model/room.js";

// Host adds a room
export const addRoom = async (req, res) => {
  try {
    const { title, location, pricePerNight } = req.body;

    if (!title || !location || !pricePerNight) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const room = await Room.create({
      title,
      location,
      pricePerNight,
      host: req.user._id
    });

    res.status(201).json({ message: "Room added successfully", room });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Customer books a room
export const bookRoom = async (req, res) => {
  try {
    const { roomId, bookedFrom, bookedTo } = req.body;

    if (!roomId || !bookedFrom || !bookedTo) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const room = await Room.findById(roomId);
    if (!room) return res.status(404).json({ message: "Room not found" });

    if (room.isBooked) {
      return res.status(400).json({ message: "Room already booked" });
    }

    room.isBooked = true;
    room.bookedBy = req.user._id;
    room.bookedFrom = new Date(bookedFrom);
    room.bookedTo = new Date(bookedTo);

    await room.save();

    res.json({ message: "Room booked successfully", room });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all available rooms
export const getAvailableRooms = async (req, res) => {
  try {
    const rooms = await Room.find({ isBooked: false }).populate("host", "name email");
    res.json({ rooms });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
