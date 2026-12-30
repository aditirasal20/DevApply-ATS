// ResumeLint icon set: 24px grid, square caps, mitred joins and an offset
// highlighter block. Stroke and fill come from the theme tokens.
const makeIcon = (name, d, fill) => {
  const Icon = ({ size = 20, className = '', ...rest }) => (
    <svg className={`icon ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...rest}>
      {fill && <path className="icon-fill" d={fill} />}
      <path className="icon-line" d={d} />
    </svg>
  );
  Icon.displayName = name;
  return Icon;
};

export const IconGrid = makeIcon('IconGrid', 'M4 4h7v7H4zM14 4h6v4h-6zM14 11h6v9h-6zM4 14h7v6H4z', 'M15 12h7v10h-7z');
export const IconDoc = makeIcon('IconDoc', 'M5 3h10l4 4v14H5zM15 3v4h4M8.5 11h7M8.5 14.5h7M8.5 18h4', 'M9 12h12v11H9z');
export const IconLetter = makeIcon('IconLetter', 'M3 6h18v13H3zM3 7l9 7 9-7', 'M5 13h18v8H5z');
export const IconCode = makeIcon('IconCode', 'M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14', 'M10 9h6v8h-6z');
export const IconTarget = makeIcon('IconTarget', 'M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5M8 12l3 3 5-6', 'M10 10h8v8h-8z');
export const IconChart = makeIcon('IconChart', 'M3 21h18M6 17v-6M12 17V5M18 17v-9', 'M11 8h5v11h-5z');
export const IconPlan = makeIcon('IconPlan', 'M3 5h18v14H3zM3 10h18M7 15h4', 'M13 13h10v8H13z');
export const IconBriefcase = makeIcon('IconBriefcase', 'M3 8h18v12H3zM9 8V4h6v4M3 13h18', 'M10 14h6v4h-6z');
export const IconPulse = makeIcon('IconPulse', 'M3 12h4l3-7 4 14 3-7h4', 'M10 10h6v6h-6z');
export const IconBolt = makeIcon('IconBolt', 'M13 3L5 14h6l-1 7 9-11h-6z', 'M11 10h7v6h-7z');
export const IconClock = makeIcon('IconClock', 'M8 3h8l5 5v8l-5 5H8l-5-5V8zM12 7v5l3 3', 'M12 12h6v6h-6z');
export const IconUpload = makeIcon('IconUpload', 'M4 15v5h16v-5M12 15V4M7 9l5-5 5 5', 'M8 16h10v6H8z');
export const IconScan = makeIcon('IconScan', 'M4 4h16v16H4zM2 12h20M8 8h8M8 16h5', 'M6 13h14v5H6z');
export const IconBulb = makeIcon('IconBulb', 'M9 18h6M10 21h4M9 15v-2L6 10V6l3-3h6l3 3v4l-3 3v2z', 'M11 7h6v6h-6z');
export const IconTrend = makeIcon('IconTrend', 'M3 17l6-6 4 4 8-8M15 7h6v6');
export const IconCheck = makeIcon('IconCheck', 'M5 12.5l4.5 4.5L19 7');
export const IconOk = makeIcon('IconOk', 'M3 3h18v18H3zM7.5 12l3 3 6-6.5');
export const IconFail = makeIcon('IconFail', 'M3 3h18v18H3zM8.5 8.5l7 7M15.5 8.5l-7 7');
export const IconWarn = makeIcon('IconWarn', 'M12 3l10 17H2zM12 10v4M12 17v.1');
export const IconInfo = makeIcon('IconInfo', 'M3 3h18v18H3zM12 11v6M12 7v.1');
export const IconClose = makeIcon('IconClose', 'M6 6l12 12M18 6L6 18');
export const IconMenu = makeIcon('IconMenu', 'M4 7h16M4 12h16M4 17h10');
export const IconArrowRight = makeIcon('IconArrowRight', 'M4 12h15M13 6l6 6-6 6');
export const IconArrowLeft = makeIcon('IconArrowLeft', 'M20 12H5M11 6l-6 6 6 6');
export const IconArrowDown = makeIcon('IconArrowDown', 'M12 4v15M6 13l6 6 6-6');
export const IconArrowOut = makeIcon('IconArrowOut', 'M7 17L17 7M8 7h9v9');
export const IconChevron = makeIcon('IconChevron', 'M6 9l6 6 6-6');
export const IconCopy = makeIcon('IconCopy', 'M9 9h11v11H9zM15 9V4H4v11h5');
export const IconDownload = makeIcon('IconDownload', 'M12 4v11M7 10l5 5 5-5M5 20h14');
export const IconLogout = makeIcon('IconLogout', 'M10 4H4v16h6M10 12h10M16 8l4 4-4 4');
export const IconRetry = makeIcon('IconRetry', 'M20 12a8 8 0 1 1-2.5-5.8M18 3v4h-4');
