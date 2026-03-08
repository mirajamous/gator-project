import fs from "fs";
import os from "os";
import path from "path";

function getConfigFilePath(): string {
  return path.join(os.homedir(), '.gatorconfig.json');
}

function writeConfig(cfg: Config): void {
  const json = {
    db_url: cfg.dbUrl,
    current_user_name: cfg.currentUserName
  };
  fs.writeFileSync(getConfigFilePath(), JSON.stringify(json, null, 2));
}
function validateConfig(rawConfig: any): Config {
  if (typeof rawConfig.db_url !== "string") {
    throw new Error("Invalid config: missing db_url");
  }
  return {
    dbUrl: rawConfig.db_url,
    currentUserName: rawConfig.current_user_name
  };
}

// export function readConfig(): Config {
//   const rawData = fs.readFileSync(getConfigFilePath(), 'utf-8');
//   const parsed = JSON.parse(rawData);
//   return validateConfig(parsed);
// }

// export function setUser(userName: string, cfg: Config) {
//   cfg.currentUserName = userName;
//   writeConfig(cfg);
// }

type Config = {
  dbUrl: string;
  currentUserName?: string;
};

// export const CONFIG_FILE = path.resolve(process.env.HOME || ".", ".gatorconfig.json");

// export function readConfig() {
//   if (!fs.existsSync(CONFIG_FILE)) return {};
//   return JSON.parse(fs.readFileSync(CONFIG_FILE, "utf-8"));
// }

// export function setUser(username: string) {
//   const cfg = readConfig();
//   cfg.currentUserName = username;
//   fs.writeFileSync(CONFIG_FILE, JSON.stringify(cfg, null, 2));
// }
export const CONFIG_FILE = path.resolve(process.env.HOME || ".", ".gatorconfig.json");

export function readConfig() {
  if (!fs.existsSync(CONFIG_FILE)) return {};
  return JSON.parse(fs.readFileSync(CONFIG_FILE, "utf-8"));
}

// ONLY takes username now
export function setUser(username: string) {
  const cfg = readConfig();
  cfg.currentUserName = username;
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(cfg, null, 2));
}