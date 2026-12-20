import { Router, Response } from "express";
import User from "./user.model";
import {
  AuthRequest,
  protect,
} from "../../common/middleware/auth.middleware";

const router = Router();

router.get(
  "/me",
  protect,
  async (req: AuthRequest, res: Response) => {
    try {
      const user = await User.findById(req.userId);

      if (!user) {
        res.status(404).json({
          success: false,
          message: "User not found",
        });
        return;
      }

      res.status(200).json({
        success: true,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          profileImage: user.profileImage,
        },
      });
    } catch {
      res.status(500).json({
        success: false,
        message: "Failed to fetch user profile",
      });
    }
  }
);

export default router;