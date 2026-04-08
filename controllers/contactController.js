import Contact from "../models/contacts.js";
import Group from "../models/groups.js";

// 1. Lấy tất cả liên hệ thuộc nhóm “Bạn bè” của người dùng hiện tại

export const getContactsByGroupName = async (req, res) => {
  try {
    const group = await Group.findOne({ name: "Bạn bè", user: req.user._id });
    if (!group) return res.json([]);
    const contacts = await Contact.find({ group: group._id, user: req.user._id });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 2. Lọc các liên hệ có địa chỉ ở Hà Nội và thuộc nhóm “Công việc”
export const filterContactsByCityAndGroup = async (req, res) => {
  try {
    const group = await Group.findOne({ name: "Công việc", user: req.user._id });
    if (!group) return res.json([]);
    const contacts = await Contact.find({ city: "Hà Nội", group: group._id, user: req.user._id });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  } 
};

// 3. Thống kê tổng số lượng liên hệ phân loại theo từng thành phố
export const countContactsByCity = async (req, res) => {
  try {
    const result = await Contact.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: "$city", total: { $sum: 1 } } },
    ]);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 4. Tìm danh sách 3 nhóm có số lượng liên hệ được lưu trữ nhiều nhất
export const top3GroupsByContacts = async (req, res) => {
  try {
    const result = await Contact.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: "$group", total: { $sum: 1 } } },
      { $sort: { total: -1 } },
      { $limit: 3 },
      {
        $lookup: {
          from: "groups",
          localField: "_id",
          foreignField: "_id",
          as: "group",
        },
      },
      { $unwind: "$group" },
      { $project: { groupName: "$group.name", total: 1 } },
    ]);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 5. Tìm kiếm và liệt kê các liên hệ có số điện thoại giống nhau (bị trùng)
export const duplicatePhones = async (req, res) => {
  try {
    const result = await Contact.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: "$phone", count: { $sum: 1 }, contacts: { $push: "$$ROOT" } } },
      { $match: { count: { $gt: 1 } } },
    ]);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 6. Lấy danh sách các liên hệ chưa từng thực hiện tương tác (interactionCount bằng 0)
export const contactsNoInteraction = async (req, res) => {
  try {
    const contacts = await Contact.find({ user: req.user._id, interactionCount: 0 });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 7. Tính toán số lần tương tác trung bình trên mỗi liên hệ của người dùng
export const avgInteractionPerContact = async (req, res) => {
  try {
    const result = await Contact.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: null, avgInteraction: { $avg: "$interactionCount" } } },
    ]);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 8. Thống kê số lượng liên hệ mới được tạo ra theo từng tháng trong năm
export const countContactsByMonth = async (req, res) => {
  try {
    const result = await Contact.aggregate([
      { $match: { user: req.user._id } },
      {
        $group: {
          _id: { year: { $year: "$createdAt" }, month: { $month: "$createdAt" } },
          total: { $sum: 1 },
        },
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } },
    ]);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Alias exports để tương thích với các định nghĩa route đã thiết lập ở file routes/contacts.js
export const groupCity = countContactsByCity;
export const topGroup = top3GroupsByContacts;
export const searchPhone = duplicatePhones;
export const noInteractionContacts = contactsNoInteraction;
export const avgInteraction = avgInteractionPerContact;
export const statsByMonth = countContactsByMonth;