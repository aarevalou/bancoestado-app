import AsyncStorage from "@react-native-async-storage/async-storage";
import { saveUser, TRANSFERS_KEY } from "../storage";
import { getUser, getTransfers } from "../storage";
import { initialUser, initialTransfers } from "../InitialData";

export async function initializeUser() {
  const user = await getUser();
  if (!user) {
    await saveUser(initialUser);
  }
}

export async function initializeTransfers() {
  const existingTransfers = await getTransfers();

  if (existingTransfers.length > 0) {
    console.log("Transfers ya existen, no se inicializa nada.");
    return;
  }

  try {
    await AsyncStorage.setItem(TRANSFERS_KEY, JSON.stringify(initialTransfers));
    console.log("Transfers inicializados correctamente.");
  } catch (error) {
    console.error("Error inicializando transfers:", error);
  }
}

export async function resetAppData() {
  try {
    await AsyncStorage.clear();
    await initializeData();
    console.log("Datos reiniciados correctamente.");
  } catch (error) {
    console.error("Error al reiniciar los datos:", error);
  }
}

export async function initializeData() {
  try {
    await initializeUser();
    await initializeTransfers();
  } catch (error) {
    console.error("Error al inicializar los datos:", error);
  }
}

export function simulateLoading(
  navigation,
  currentRoute,
  nextScreen,
  nextParams = {},
  config = {}
) {
  const { firstDelay = 1200, returnDelay = 1000, secondDelay = 600 } = config;

  navigation.navigate("Loading", {
    nextScreen: returnDelay > 0 ? currentRoute.name : nextScreen,
    nextParams: returnDelay > 0 ? currentRoute.params || {} : nextParams,
    delay: firstDelay,
  });

  if (returnDelay === 0) return;

  setTimeout(() => {
    navigation.replace(currentRoute.name, currentRoute.params || {});

    setTimeout(() => {
      navigation.navigate("Loading", {
        nextScreen,
        nextParams,
        delay: secondDelay,
      });
    }, returnDelay);
  }, firstDelay);
}

export function formatRUT(text) {
  const cleanText = text.replace(/[^0-9kK]/g, "");
  const length = cleanText.length;
  if (length <= 1) return cleanText;
  if (length <= 4)
    return cleanText.slice(0, length - 1) + "-" + cleanText.slice(length - 1);
  if (length <= 7)
    return (
      cleanText.slice(0, length - 4) +
      "." +
      cleanText.slice(length - 4, length - 1) +
      "-" +
      cleanText.slice(length - 1)
    );
  return (
    cleanText.slice(0, length - 7) +
    "." +
    cleanText.slice(length - 7, length - 4) +
    "." +
    cleanText.slice(length - 4, length - 1) +
    "-" +
    cleanText.slice(length - 1)
  );
}

export function formatCLP(amount) {
  if (isNaN(amount)) return "$ 0";

  return "$" + Number(amount).toLocaleString("es-CL");
}

export function limpiarRut(rut) {
  if (rut == null) return "";
  return String(rut).replace(/[.\-\s]/g, "");
}
