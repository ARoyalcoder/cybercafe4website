type LogLevel = "info" | "warn" | "error" | "debug";

const isProduction = process.env.NODE_ENV === "production";

const formatMessage = (level: LogLevel, message: string): string => {
  const timestamp = new Date().toISOString();
  return `[${timestamp}] [${level.toUpperCase()}]: ${message}`;
};

export const logger = {
  info: (message: string, ...optionalParams: any[]) => {
    console.log(formatMessage("info", message), ...optionalParams);
  },
  warn: (message: string, ...optionalParams: any[]) => {
    console.warn(formatMessage("warn", message), ...optionalParams);
  },
  error: (message: string | Error, ...optionalParams: any[]) => {
    if (message instanceof Error) {
      console.error(formatMessage("error", message.message), message.stack, ...optionalParams);
    } else {
      console.error(formatMessage("error", String(message)), ...optionalParams);
    }
  },
  debug: (message: string, ...optionalParams: any[]) => {
    if (!isProduction) {
      console.log(formatMessage("debug", message), ...optionalParams);
    }
  },
};
