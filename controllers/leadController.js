import { Lead } from "../models/Lead.js";

export const createLead = async (req, res) => {
  try {
    const lead = await Lead.create(req.body);
    res.status(201).json({ message: "Lead created", lead });
  } catch (error) {
    console.error("Error creating lead:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};
 
export const getLeads = async (req, res) => {
  try {
    const { q, filters, match = "and", page = 1, limit = 10 } = req.query;

    const query = [];

     
    if (q) {
      const regex = new RegExp(q, "i");
      query.push({
        $or: [{ name: regex }, { email: regex }, { phone: regex }],
      });
    }

    
    if (filters) {
      let parsedFilters;
      try {
        parsedFilters = JSON.parse(filters); // expect filters to be an array of {field, operator, value}
      } catch (err) {
        return res.status(400).json({ message: "Invalid filters format" });
      }

      parsedFilters.forEach((f) => {
        const { field, operator, value } = f;
        let condition = {};

        switch (operator) {
          case "eq":
            condition[field] = value;
            break;
          case "ne":
            condition[field] = { $ne: value };
            break;
          case "regex":
            condition[field] = { $regex: value, $options: "i" };
            break;
          case "in":
            condition[field] = { $in: Array.isArray(value) ? value : [value] };
            break;
          case "gte":
            condition[field] = { $gte: value };
            break;
          case "lte":
            condition[field] = { $lte: value };
            break;
          default:
            break;
        }

        query.push(condition);
      });
    }

    
    const finalQuery =
      query.length > 0
        ? match === "or"
          ? { $or: query }
          : { $and: query }
        : {};

    const leads = await Lead.find(finalQuery)
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await Lead.countDocuments(finalQuery);

    res.json({
      total,
      page: Number(page),
      limit: Number(limit),
      data: leads,
    });
  } catch (error) {
    console.error("Error fetching leads:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};
 
export const getLeadById = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) {
      res.status(404);
      throw new Error("Lead not found");
    }
    res.json(lead);
  } catch (error) {
    console.error("Error fetching lead:", error.message);
    if (res.statusCode === 404) {
      return res.json({ message: error.message });
    }
    res.status(500).json({ message: "Server error" });
  }
};
 
export const updateLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!lead) {
      res.status(404);
      throw new Error("Lead not found");
    }
    res.json({ message: "Lead updated", lead });
  } catch (error) {
    console.error("Error updating lead:", error.message);
    if (res.statusCode === 404) {
      return res.json({ message: error.message });
    }
    res.status(500).json({ message: "Server error" });
  }
};
 
export const deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) {
      res.status(404);
      throw new Error("Lead not found");
    }
    res.json({ message: "Lead deleted" });
  } catch (error) {
    console.error("Error deleting lead:", error.message);
    if (res.statusCode === 404) {
      return res.json({ message: error.message });
    }
    res.status(500).json({ message: "Server error" });
  }
};