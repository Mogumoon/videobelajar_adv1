const LOCAL_USERS_KEY = "mockapi_users";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const getUsers = () => {
  const raw = localStorage.getItem(LOCAL_USERS_KEY);
  return raw ? JSON.parse(raw) : [];
};

const saveUsers = (users) => {
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
};

const makeToken = (user) => {
  return btoa(`${user.email}:${Date.now()}`);
};

export const mockAuth = {
  login: async (email, password) => {
    await wait(400); // simulate network latency

    const users = getUsers();
    const user = users.find(
      (u) => u.email === email && u.password === password,
    );

    if (!user) {
      const error = new Error("Email atau password salah");
      error.response = {
        status: 401,
        data: { message: "Email atau password salah" },
      };
      throw error;
    }

    const token = makeToken(user);
    return { token, user: { id: user.id, name: user.name, email: user.email } };
  },

  register: async (userData) => {
    await wait(400); // simulate network latency

    const users = getUsers();
    if (users.some((u) => u.email === userData.email)) {
      const error = new Error("Email sudah terdaftar");
      error.response = {
        status: 400,
        data: { message: "Email sudah terdaftar" },
      };
      throw error;
    }

    const id = Date.now().toString();
    const newUser = {
      id,
      name: userData.name,
      email: userData.email,
      password: userData.password,
    };

    users.push(newUser);
    saveUsers(users);

    const token = makeToken(newUser);
    return {
      token,
      user: { id: newUser.id, name: newUser.name, email: newUser.email },
    };
  },
};
