import AsyncStorage from "@react-native-async-storage/async-storage";

const REGISTERED_USER_KEY = "registeredUser";

export type RegisteredUser = {
  fullName: string;
  email: string;
  password: string;
};

export async function saveRegisteredUser(user: RegisteredUser) {
  await AsyncStorage.setItem(REGISTERED_USER_KEY, JSON.stringify(user));
}

export async function getRegisteredUser(): Promise<RegisteredUser | null> {
  const raw = await AsyncStorage.getItem(REGISTERED_USER_KEY);
  if (!raw) return null;
  return JSON.parse(raw) as RegisteredUser;
}

export async function validateSignIn(email: string, password: string) {
  const user = await getRegisteredUser();

  if (!user) {
    return { success: false, message: "Qeydiyatdan keçmiş istifadəçi tapılmadı" };
  }

  if (user.email.trim().toLowerCase() !== email.trim().toLowerCase()) {
    return { success: false, message: "Bu email ilə qeydiyat tapılmadı" };
  }

  if (user.password !== password) {
    return { success: false, message: "Şifrə yanlışdır" };
  }

  return { success: true, message: "Uğurlu giriş" };
}
