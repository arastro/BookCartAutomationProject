import { Logger, ILogObj } from 'tslog';

export class TestLogger {
  private static instance: Logger<ILogObj>;

  private constructor() {}

  public static getLogger(): Logger<ILogObj> {
    if (!TestLogger.instance) {
      TestLogger.instance = new Logger<ILogObj>({
        minLevel: 0,
        type: 'pretty',
        prettyLogTemplate: '{{yyyy}}-{{mm}}-{{dd}} {{hh}}:{{MM}}:{{ss}} {{logLevelName}} ',
        prettyErrorTemplate: '\n{{errorName}} {{errorMessage}}\nerror stack:\n{{errorStack}}',
        prettyErrorStackTemplate: '  • {{fileName}}\t{{method}}\n\t{{filePathWithLine}}',
        prettyErrorParentNamesSeparator: ':',
        prettyErrorLoggerNameDelimiter: '\t',
        stylePrettyLogs: true,
        prettyLogTimeZone: 'local',
      });
    }
    return TestLogger.instance;
  }

  public static info(message: string, ...args: unknown[]): void {
    this.getLogger().info(message, ...args);
  }

  public static debug(message: string, ...args: unknown[]): void {
    this.getLogger().debug(message, ...args);
  }

  public static warn(message: string, ...args: unknown[]): void {
    this.getLogger().warn(message, ...args);
  }

  public static error(message: string, ...args: unknown[]): void {
    this.getLogger().error(message, ...args);
  }

  public static fatal(message: string, ...args: unknown[]): void {
    this.getLogger().fatal(message, ...args);
  }
}

export const logger = TestLogger.getLogger();
