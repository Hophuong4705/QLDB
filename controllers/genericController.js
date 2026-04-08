const genericController = {
  create: (Model) => async (req, res) => {
    try {
      const dataToCreate = { ...req.body, user: req.user._id };
      const data = await Model.create(dataToCreate);
      res.status(201).json(data);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  update: (Model) => async (req, res) => {
    try {
      const { id } = req.params;
      const data = await Model.findOneAndUpdate(
        { _id: id, user: req.user._id },
        req.body,
        { new: true }
      );

      if (!data) {
        return res.status(404).json({ message: "Không tìm thấy hoặc không có quyền" });
      }

      res.json(data);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  delete: (Model) => async (req, res) => {
    try {
      const { id } = req.params;
      const data = await Model.findOneAndDelete({ _id: id, user: req.user._id });

      if (!data) {
        return res.status(404).json({ message: "Không tìm thấy hoặc không có quyền" });
      }

      res.json({ message: "Deleted successfully" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  getAll: (Model, populate = "") => async (req, res) => {
    try {
      const { sort, keyword, ...filters } = req.query;

      filters.user = req.user._id;

      if (keyword) {
        filters.$or = [
          { fullName: { $regex: keyword, $options: "i" } },
          { name: { $regex: keyword, $options: "i" } }
        ];
      }

      let query = Model.find(filters);

      if (populate) {
        query = query.populate(populate);
      }

      if (sort) {
        query = query.sort(sort);
      }

      const data = await query;
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  getOne: (Model, populate = "") => async (req, res) => {
    try {
      const { id } = req.params;

      let query = Model.findOne({ _id: id, user: req.user._id });

      if (populate) {
        query = query.populate(populate);
      }

      const data = await query;

      if (!data) {
        return res.status(404).json({ message: "Không tìm thấy hoặc không có quyền" });
      }

      res.json(data);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};

export default genericController;