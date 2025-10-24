import fs from 'fs';
import path from 'path';

const logsDir = path.join(__dirname, '../../logs');

// Ensure logs directory exists
if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir, { recursive: true });
}

enum LogLevel {
    INFO = 'INFO',
    WARN = 'WARN',
    ERROR = 'ERROR',
    DEBUG = 'DEBUG',
}

class Logger {
    private writeLog(level: LogLevel, message: string, meta?: any) {
        const timestamp = new Date().toISOString();
        const logMessage = `[${timestamp}] [${level}] ${message}`;
        const logWithMeta = meta
            ? `${logMessage} ${JSON.stringify(meta)}`
            : logMessage;

        // Console output
        console.log(logWithMeta);

        // File output
        const logFile = path.join(logsDir, `${new Date().toISOString().split('T')[0]}.log`);
        fs.appendFileSync(logFile, logWithMeta + '\n');
    }

    info(message: string, meta?: any) {
        this.writeLog(LogLevel.INFO, message, meta);
    }

    warn(message: string, meta?: any) {
        this.writeLog(LogLevel.WARN, message, meta);
    }

    error(message: string, meta?: any) {
        this.writeLog(LogLevel.ERROR, message, meta);
    }

    debug(message: string, meta?: any) {
        if (process.env.LOG_LEVEL === 'debug') {
            this.writeLog(LogLevel.DEBUG, message, meta);
        }
    }
}

export default new Logger();