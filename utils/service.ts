// import AsyncStorage from "@react-native-async-storage/async-storage";

// const TASKS_KEY = "TASKS_LIST";

// // Save task
// export const saveTask = async (task: any) => {
//   try {
//     const storedTasks = await AsyncStorage.getItem(TASKS_KEY);
//     const tasks = storedTasks ? JSON.parse(storedTasks) : [];
//     const updatedTasks = [...tasks, { ...task, id: Date.now().toString() }];
//     await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(updatedTasks));
//   } catch (e) {
//     console.error("Failed to save task", e);
//   }
// };

// // Get all tasks
// export const getTasks = async () => {
//   const storedTasks = await AsyncStorage.getItem(TASKS_KEY);
//   return storedTasks ? JSON.parse(storedTasks) : [];
// };

// // Delete task
// export const deleteTask = async (taskId: string) => {
//   const storedTasks = await getTasks();
//   const filteredTasks = storedTasks.filter((task: any) => task.id !== taskId);
//   await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(filteredTasks));
// };

// // Update task
// export const updateTask = async (updatedTask: any) => {
//   const storedTasks = await getTasks();
//   const updatedTasks = storedTasks.map((task: any) =>
//     task.id === updatedTask.id ? updatedTask : task
//   );
//   await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(updatedTasks));
// };

import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "TASKS_LIST";

export type ItemType = "task" | "reminder" | "project";

// Utility to generate prefixed IDs
const generateId = (type: "task" | "reminder" | "project") =>
  `${type}_${Date.now()}`;

// Save item (task, reminder, project)
export const saveItem = async (
  form: any,
  type: "task" | "reminder" | "project"
) => {
  try {
    const storedItems = await AsyncStorage.getItem(STORAGE_KEY);
    const items = storedItems ? JSON.parse(storedItems) : [];

    let newItem: any = { id: generateId(type), type, ...form };

    // Add defaults if necessary
    if (type === "task") {
      newItem = { subTask: [], ...newItem };
    } else if (type === "project") {
      newItem = { milestones: [], ...newItem };
    }

    const updatedItems = [...items, newItem];
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedItems));
  } catch (e) {
    console.error(`Failed to save ${type}`, e);
  }
};

// Get all items (optionally filter by type)
export const getItems = async (type?: "task" | "reminder" | "project") => {
  const storedItems = await AsyncStorage.getItem(STORAGE_KEY);
  const items = storedItems ? JSON.parse(storedItems) : [];
  return type ? items.filter((item: any) => item.type === type) : items;
};

// Delete item by ID
export const deleteItem = async (itemId: string) => {
  const storedItems = await getItems();
  const filteredItems = storedItems.filter((item: any) => item.id !== itemId);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filteredItems));
};

// Update item
export const updateItem = async (updatedItem: any) => {
  const storedItems = await getItems();
  const updatedItems = storedItems.map((item: any) =>
    item.id === updatedItem.id ? updatedItem : item
  );
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedItems));
};
