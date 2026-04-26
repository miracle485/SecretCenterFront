import type { ThemeConfig } from "antd";

export const appTheme: ThemeConfig = {
  token: {
    colorPrimary: "#0B63CE",
    colorSuccess: "#1E9B5C",
    colorInfo: "#1994FF",
    colorWarning: "#D97706",
    colorError: "#D14343",
    colorBgLayout: "#EEF5FB",
    colorBgContainer: "#FFFFFF",
    colorText: "#14324C",
    colorTextSecondary: "#4F6B82",
    colorBorderSecondary: "#D8E5F1",
    borderRadius: 18,
    borderRadiusLG: 24,
    fontFamily:
      '"IBM Plex Sans", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif',
    fontFamilyCode: '"IBM Plex Mono", "SFMono-Regular", "Consolas", monospace',
  },
  components: {
    Layout: {
      headerBg: "#F7FBFF",
      siderBg: "#0B1F33",
      bodyBg: "#EEF5FB",
      triggerBg: "#0B1F33",
    },
    Card: {
      headerBg: "transparent",
    },
    Table: {
      headerBg: "#F3F8FC",
      headerColor: "#17314B",
    },
  },
};
