const express = require("express");
const app = express();
const { resolve } = require("node:path");
const fs = require("node:fs");
const { error } = require("node:console");

const port = 3000;

app.use(express.json());

//Q1
app.post("/user", (req, res, next) => {
  const { name, age, email, password } = req.body;

  fs.readFile(resolve("./users.json"), "utf-8", (error, data) => {
    if (error) {
      return res.status(500).json({
        message: "Failed to read users file",
      });
    }
    data = JSON.parse(data);
    const isEmailExists = data.find((user) => user.email === email);

    if (isEmailExists) {
      return res.status(409).json({
        message: "Email Exists",
      });
    }

    const newUser = {
      name,
      age,
      email,
      password,
      id: Date.now(),
    };

    data.push(newUser);
    data = JSON.stringify(data);
    fs.writeFile(resolve("./users.json"), data, (error) => {
      if (error) {
        return res.status(500).json({
          message: "Failed to add user",
        });
      }

      return res.status(201).json({
        message: "User added successfully",
        user: newUser,
      });
    });
  });
});

//Q2
app.patch("/user/:id", (req, res, next) => {
  const userId = Number(req.params.id);

  fs.readFile(resolve("./users.json"), "utf-8", (error, data) => {
    if (error) {
      return res.status(500).json({
        message: "Failed to read users",
      });
    }

    const userData = JSON.parse(data);

    const isUserExist = userData.find((user) => user.id === userId);

    if (!isUserExist) {
      return res.status(404).json({
        message: "User Doesn't Exist",
      });
    }

    Object.assign(isUserExist, req.body);

    fs.writeFile(resolve("./users.json"), JSON.stringify(userData), (error) => {
      if (error) {
        return res.status(500).json({
          message: "Failed to update user",
        });
      }

      return res.status(200).json({
        message: "User Updated Successfully",
        user: isUserExist,
      });
    });
  });
});

//Q3
app.delete("/user{/:id}", (req, res, next) => {
  const userId = req.params.id ? Number(req.params.id) : Number(req.body.id);

  fs.readFile(resolve("./users.json"), "utf-8", (error, data) => {
    if (error) {
      return res.status(500).json({
        message: "Failed to read users",
      });
    }

    const userData = JSON.parse(data);

    const isUserExist = userData.find((user) => user.id === userId);

    if (!isUserExist) {
      return res.status(404).json({
        message: "User Doesn't Exist",
      });
    }

    const userIndex = userData.indexOf(isUserExist);
    userData.splice(userIndex, 1);
    fs.writeFile(resolve("./users.json"), JSON.stringify(userData), (error) => {
      if (error) {
        return res.status(500).json({
          message: "Failed to delete user",
        });
      }

      return res.status(200).json({
        message: "User deleted Successfully",
      });
    });
  });
});

//Q4
app.get("/user/getByName", (req, res) => {
  const userName = req.query.name;

  fs.readFile("./users.json", "utf-8", (error, data) => {
    if (error) {
      return res.status(500).json({
        message: "Failed to read users",
      });
    }

    const userData = JSON.parse(data);

    const isUserExist = userData.filter((user) => user.name === userName);

    if (!isUserExist) {
      return res.status(404).json({
        message: "User name not found.",
      });
    }

    return res.status(200).json(isUserExist);
  });
});

//Q5
app.get("/user", (req, res, next) => {
  fs.readFile("./users.json", "utf-8", (error, data) => {
    if (error) {
      return res.status(500).json({
        message: "Failed to read users",
      });
    }

    const userData = JSON.parse(data);

    return res.status(200).json(userData);
  });
});

//Q6
app.get("/user/filter", (req, res, next) => {
  const minAge = Number(req.query.minAge);

  fs.readFile(resolve("./users.json"),"utf-8", (error, data) => {
    if (error) {
      return res.status(500).json({
        message: "Failed to read users",
      });
    }

    const userData = JSON.parse(data);

    const searchedUsers = userData.filter((user) => user.age >= minAge);

    if (searchedUsers.length === 0) {
      return res.status(404).json({
        message: "no user found",
      });
    }

    return res.status(200).json(searchedUsers);
  });
});

//Q7
app.get("/user/:id", (req, res, next) => {
  const userId = Number(req.params.id);

  fs.readFile("./users.json", "utf-8", (error, data) => {
    if (error) {
      return res.status(500).json({
        message: "Failed to read users",
      });
    }

    const userData = JSON.parse(data);

    const isUserExist = userData.find((user) => user.id === userId);

    if (!isUserExist) {
      return res.status(404).json({
        message: "User Doesn't Exist",
      });
    }

    return res.status(200).json(isUserExist);
  });
});
app.listen(port, () => {
  console.log(`server is running on ${port}`);
});
