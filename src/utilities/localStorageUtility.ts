import type LocalStorageRecord from "@/models/LocalStorageRecord";

const STORAGE_NAME = "example-nextjs-edge-mdx";

function isStorageRecord<T>(value: unknown): value is LocalStorageRecord<T> {
  return (
    typeof value === "object" &&
    value !== null &&
    "data" in value &&
    "createdAt" in value &&
    "updatedAt" in value &&
    "updatedAt" in value &&
    typeof (value as LocalStorageRecord<T>).createdAt === "string" &&
    typeof (value as LocalStorageRecord<T>).updatedAt === "string"
  );
}

function getRecord<T>(key: string): LocalStorageRecord<T> | undefined {
  if (typeof window === "undefined" || !window.localStorage) {
    return undefined;
  }

  try {
    const item = localStorage.getItem(getStorageKey(key));
    if (item === null) {
      return undefined;
    }

    const parsed: unknown = JSON.parse(item);

    if (isStorageRecord<T>(parsed)) {
      return parsed;
    }

    // Fallback
    return {
      data: parsed as T,
      createdAt: "",
      updatedAt: "",
    };
  } catch (error) {
    console.error(error);
    return undefined;
  }
}

function getStorageKey(key: string): string {
  return `${STORAGE_NAME}/${key}`;
}

function getData<T>(key: string): T | undefined {
  return getRecord<T>(key)?.data;
}

function getDataWithMetadata<T>(
  key: string,
): LocalStorageRecord<T> | undefined {
  const record = getRecord<T>(key);
  if (!record) {
    return undefined;
  }
  return record.createdAt || record.updatedAt ? record : undefined;
}

function setData<T>(key: string, data: T): boolean {
  if (typeof window === "undefined" || !window.localStorage) {
    return false;
  }

  try {
    const now = new Date().toISOString();
    const existing = getRecord<T>(key);
    const createdAt = existing?.createdAt || now;

    const record: LocalStorageRecord<T> = {
      data,
      createdAt,
      updatedAt: now,
    };

    localStorage.setItem(getStorageKey(key), JSON.stringify(record));
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}

function removeData(key: string): boolean {
  if (typeof window === "undefined" || !window.localStorage) {
    return false;
  }

  try {
    localStorage.removeItem(getStorageKey(key));
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}

const localStorageUtility = {
  getData,
  getDataWithMetadata,
  setData,
  removeData,
};

export default localStorageUtility;
