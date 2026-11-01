import AsyncStorage from "@react-native-async-storage/async-storage";

export const USER_KEY = "USER";
export const TRANSFERS_KEY = "TRANSFERS";
export const API_URL_KEY = "API_URL";

export async function getUser() {
  const jsonValue = await AsyncStorage.getItem(USER_KEY);
  return jsonValue != null ? JSON.parse(jsonValue) : null;
}

export async function saveUser(user) {
  await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
}

export async function updateUserBalance(newBalance) {
  try {
    const userData = await AsyncStorage.getItem(USER_KEY);
    if (!userData) {
      console.warn("No se encontró usuario para actualizar");
      return;
    }

    const user = JSON.parse(userData);
    user.balance = newBalance;

    await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
    console.log("Usuario actualizado:", user);
  } catch (error) {
    console.error("Error al actualizar el balance:", error);
  }
}

export async function updateUserName(newName) {
  try {
    const userData = await AsyncStorage.getItem(USER_KEY);
    if (!userData) {
      console.warn("No se encontró usuario para actualizar");
      return;
    }

    const user = JSON.parse(userData);
    user.name = newName;

    await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
    console.log("Nombre de usuario actualizado:", user);
  } catch (error) {
    console.error("Error al actualizar el nombre de usuario:", error);
  }
}

export async function getTransfers() {
  try {
    const jsonValue = await AsyncStorage.getItem(TRANSFERS_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error("Error obteniendo las transferencias:", error);
    return [];
  }
}

export async function saveTransfer({ name, amount, date, deposit, t_number }) {
  try {
    const existing = await getTransfers();
    console.log("Transferencias actuales:", existing);

    const maxId = existing.reduce((max, t) => {
      const idNum = parseInt(t.id, 10);
      return isNaN(idNum) ? max : Math.max(max, idNum);
    }, 0);

    const newTransfer = {
      id: (maxId + 1).toString(),
      name,
      amount,
      date,
      deposit,
      t_number,
    };

    const updatedTransfers = [...existing, newTransfer];
    await AsyncStorage.setItem(TRANSFERS_KEY, JSON.stringify(updatedTransfers));
    console.log("Transferencia guardada:", newTransfer);
  } catch (error) {
    console.error("Error al guardar la transferencia:", error);
  }
}

export async function getLastTransactionId() {
  const lastId = await AsyncStorage.getItem("lastTransactionId");
  return lastId ? parseInt(lastId, 10) : 0;
}

export async function setLastTransactionId(id) {
  await AsyncStorage.setItem("lastTransactionId", id.toString());
}

export async function getApiUrl() {
  try {
    const url = await AsyncStorage.getItem(API_URL_KEY);
    return url || null;
  } catch (error) {
    console.error("Error obteniendo API URL:", error);
    return null;
  }
}

export async function saveApiUrl(url) {
  try {
    await AsyncStorage.setItem(API_URL_KEY, url);
    console.log("API URL guardada:", url);
  } catch (error) {
    console.error("Error guardando API URL:", error);
  }
}