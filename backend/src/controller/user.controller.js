import { User } from "../model/user.model.js";

const userRegister = async (req, res) => {
  const { email, password, userName } = req.body;

  if (!userName || !email || !password) {
    return res.status(400).json({
      message: "data is incomplete",
      data: {},
      success: false,
    });
  }
  try {
    const user = await User.findOne({ email });

    if (user){
      return res.status(400).json({
        message: "user already exist",
        data: {},
        success: false,
      });
    }
    const newUser = await User.create({
      email,
      password,
      userName,
    });

    const anotherUser = newUser.toObject();
    delete anotherUser.password;

    if (!newUser) {
      res.status(500).json({
        message: "server is not respondening",
        data: {},
        success: false,
      });
    }
    console.log(newUser);
    return res.status(200).json({
      message: "user create sucessfully",
      data: {},
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

const userLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        data: {},
        success: false,
      });
    }

    const isPassword = await user.isPasswordCorrect(password);

    if (!isPassword) {
      return res.status(400).json({
        message: "Password is incorrect",
        data: {},
        success: false,
      });
    }

    const anotherUser = user.toObject();
    delete anotherUser.password;

    return res.status(200).json({
      message: "User logged in successfully",
      data: anotherUser,
      success: true,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error",
      data: {},
      success: false,
    });
  }
};

export { userRegister, userLogin };
