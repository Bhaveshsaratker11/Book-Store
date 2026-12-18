import jwt from "jsonwebtoken";

// Runs before the book routes. Lets the request through only if it has a valid token.
export const protect = (req, res, next) => {
  // the frontend sends:  Authorization: Bearer <token>
  const header = req.headers.authorization || "";
  const token = header.replace("Bearer ", "");

  try {
    jwt.verify(token, process.env.JWT_SECRET); // throws an error if the token is fake or expired
    next(); // token is fine, go to the route
  } catch (error) {
    res.status(401).json({ message: "Please log in first" });
  }
};
