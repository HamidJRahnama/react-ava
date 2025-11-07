import { Box, Typography, Tabs, Tab } from '@mui/material';
import { useState } from 'react';
import { useRef, useMemo } from 'react';
import TranscriptTabs from '../TranscriptTabs';

const sampleData = {
  "id": 86964,
  "url": "http://harf.roshan-ai.ir/media/files/59/04/756298081671-c47cfa83ad76eb217f5b2b1337c39bc666804004_360p.mp4",
  "duration": "0:04:23.000",
  "processed": "2025-10-30T10:52:27.630803",
  "segments": [
    { "start": "0:00:2.460", "end": "0:00:10.440", "text": "هر در بسته ای یه روزی باز میشه هر چیزی هم پشت" },
    { "start": "0:00:10.440", "end": "0:00:14.550", "text": "پشت اون در باشه وسوسه میشه که" },
    { "start": "0:00:14.550", "end": "0:00:20.520", "text": "دنبال خوشحالی بیشتر و خوشبختی بیشتر بریم" },
    { "start": "0:00:20.520", "end": "0:00:28.500", "text": "عین همون اطاعت" },
    { "start": "0:00:28.500", "end": "0:00:32.100", "text": "" },
    { "start": "0:00:32.880", "end": "0:00:36.360", "text": "محبوب مادر خواب دیدم" },
    { "start": "0:00:36.420", "end": "0:00:39.090", "text": "توی دشت از نعنا" },
    { "start": "0:00:40.410", "end": "0:00:48.390", "text": "پاهای تو خوابم برده نمی دونی که همین" },
    { "start": "0:00:48.390", "end": "0:00:50.370", "text": "به سواد" },
    { "start": "0:00:50.400", "end": "0:00:58.020", "text": "چه بلایی به سرم آورده" },
    { "start": "0:00:58.020", "end": "0:01:1.110", "text": "مثل یه سیل" },
    { "start": "0:01:1.290", "end": "0:01:9.270", "text": "کوچه ها زدم وقتی از گریه با بارون تنمه" },
    { "start": "0:01:9.270", "end": "0:01:13.620", "text": "به حق بده بهم بریزم" },
    { "start": "0:01:13.620", "end": "0:01:16.410", "text": "اولین" },
    { "start": "0:01:16.800", "end": "0:01:24.780", "text": "تجربه مردنمه جناب عطاالدوله برای پسرشون اصلا طلب خواسته بودن" },
    { "start": "0:01:24.780", "end": "0:01:32.760", "text": "تلخ روزم مثل حرفای تویه" },
    { "start": "0:01:32.760", "end": "0:01:34.620", "text": "جای من نه" },
    { "start": "0:01:34.800", "end": "0:01:42.780", "text": "زندگیمون جای تویه چشم نه بگو دوتا دالونه خیلی" },
    { "start": "0:01:42.780", "end": "0:01:50.760", "text": "که هنوز محو تماشای تویه این روزا حس میکنی" },
    { "start": "0:01:50.760", "end": "0:01:58.740", "text": "چهریه هام شیشه خالی از راه تویه" },
    { "start": "0:01:58.740", "end": "0:02:2.100", "text": "" },
    { "start": "0:02:2.970", "end": "0:02:9.960", "text": "خیلی دوستش داری مطمینی" },
    { "start": "0:02:10.350", "end": "0:02:13.530", "text": "اونقدری که هیچکس ترکم نمی کنه" },
    { "start": "0:02:13.530", "end": "0:02:15.060", "text": "هیچکس نمی فهمه" },
    { "start": "0:02:17.400", "end": "0:02:25.380", "text": "داشت نگاه می کرد تیر نگاهش رو احساس می کرد" },
    { "start": "0:02:25.500", "end": "0:02:29.730", "text": "وای یه چوبه رنده شده چقدر خوب بود" },
    { "start": "0:02:30.180", "end": "0:02:33.870", "text": "چقدر چشماش نگاهش" },
    { "start": "0:02:34.590", "end": "0:02:38.400", "text": "من کوچ می کنم" },
    { "start": "0:02:38.700", "end": "0:02:46.200", "text": "خاطرات تو از صداهای بلند تو سرم" },
    { "start": "0:02:46.740", "end": "0:02:51.930", "text": "بی تو غیر قابل تحملم" },
    { "start": "0:02:52.200", "end": "0:02:58.290", "text": "از خودم پناه می برم" },
    { "start": "0:02:59.160", "end": "0:03:7.140", "text": "با توام شعله باداورده با توام" },
    { "start": "0:03:7.140", "end": "0:03:11.190", "text": "برگه سه بارون خورده" },
    { "start": "0:03:11.400", "end": "0:03:16.590", "text": "نیستی اما تموم این شبا" },
    { "start": "0:03:16.830", "end": "0:03:21.810", "text": "روی پاهای تو خوابم برده" },
    { "start": "0:03:22.020", "end": "0:03:24.300", "text": "من خاطرخواهی شاگرد نجار شد" },
    { "start": "0:03:24.420", "end": "0:03:32.400", "text": "تلخ روزا مثل حرفای تویه جای من نه" },
    { "start": "0:03:32.400", "end": "0:03:40.380", "text": "زندگیم جای تویه چاره چشم بگو دوتا دالون خیلی" },
    { "start": "0:03:40.380", "end": "0:03:48.360", "text": "که هنوز محو تماشای تویه این روزا" },
    { "start": "0:03:48.360", "end": "0:03:56.340", "text": "می کنم فریهام شیشه خالی از راه" },
    { "start": "0:03:56.340", "end": "0:04:0.360", "text": "" },
    { "start": "0:04:3.510", "end": "0:04:8.340", "text": "حنا از قلم نقاش طبیعت" },
    { "start": "0:04:15.270", "end": "0:04:21.660", "text": "" }
  ],
  "filename": "756298081671-c47cfa83ad76eb217f5b2b1337c39bc666804004_360p.mp4"
};
const UploadFileContent = ({
  // sampleData = defaultSample,
  currentTime = 0,
  extraAction = null,
  TextIcon = "",
  TimeIcon = "",
  tabdata = {},
  onFileChange = () => {},
}) => {
  const [fileUploaded, setFileUploaded] = useState(false);
  const [internalTabValue, setInternalTabValue] = useState(0);
  const inputRef = useRef(null);

  // Robust time parsing utilities
  const timeToSeconds = (timeStr = "00:00:00.000") => {
    // Accept hh:mm:ss(.ms) or mm:ss(.ms) or ss(.ms)
    if (!timeStr) return 0;
    const parts = timeStr.split(":").map((p) => p.trim());
    let seconds = 0;
    if (parts.length === 3) {
      const h = parseInt(parts[0], 10) || 0;
      const m = parseInt(parts[1], 10) || 0;
      const s = parseFloat(parts[2]) || 0;
      seconds = h * 3600 + m * 60 + s;
    } else if (parts.length === 2) {
      const m = parseInt(parts[0], 10) || 0;
      const s = parseFloat(parts[1]) || 0;
      seconds = m * 60 + s;
    } else {
      seconds = parseFloat(parts[0]) || 0;
    }
    return seconds;
  };

  const formatTime = (timeStr = "00:00:00.000") => {
    if (!timeStr) return "00:00";
    const parts = timeStr.split(":");
    // If hours are present and > 0, show hh:mm:ss, otherwise mm:ss
    const hours = parts.length === 3 ? parseInt(parts[0], 10) || 0 : 0;
    const minutes =
      parts.length === 3
        ? (parts[1] || "0").padStart?.(2, "0") ?? parts[1]
        : parts.length === 2
        ? (parts[0] || "0").padStart?.(2, "0") ?? parts[0]
        : "00";
    const secondsPart =
      parts.length === 3 ? parts[2] : parts.length === 2 ? parts[1] : parts[0];
    const seconds = Math.floor(parseFloat(secondsPart) || 0)
      .toString()
      .padStart(2, "0");

    if (hours > 0) {
      return `${String(hours).padStart(2, "0")}:${String(
        parseInt(minutes, 10)
      ).padStart(2, "0")}:${seconds}`;
    }
    return `${String(parseInt(minutes, 10)).padStart(2, "0")}:${seconds}`;
  };

  // Memoize parsed segments for performance
  const segments = useMemo(
    () =>
      (sampleData?.segments || []).map((seg) => {
        const startSec = timeToSeconds(seg.start);
        const endSec = timeToSeconds(seg.end);
        return {
          ...seg,
          startSec,
          endSec,
          displayText: seg.text && seg.text.trim() !== "" ? seg.text : "[---]",
        };
      }),
    [sampleData]
  );

  const handleFileSelect = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      setFileUploaded(true);
      onFileChange(file);
    }
  };

  const handleDropAreaClick = () => {
    if (inputRef.current) inputRef.current.click();
  };

  const handleInternalTabChange = (_, newValue) =>
    setInternalTabValue(newValue);

  // Render simple (no timestamps) view
  const renderSimpleText = () => {
    // Using currentTime prop to determine active segment
    const textParts = segments.map((s) => ({
      text: s.displayText,
      isActive: currentTime >= s.startSec && currentTime <= s.endSec,
    }));

    return (
      <Box sx={{ p: 2, height: "320px", overflow: "auto" }}>
        <Typography
          component="p"
          sx={{
            fontFamily: "IRANYekan, sans-serif",
            fontWeight: 300,
            fontSize: "16px",
            lineHeight: 1.5,
            letterSpacing: "0%",
            whiteSpace: "pre-wrap",
          }}
        >
          {textParts.map((part, i) => (
            <Box
              key={i}
              component="span"
              sx={{
                color: part.isActive ? "#00BA9F" : "#000",
                transition: "color 0.3s ease",
                mx: 0.3,
              }}
            >
              {part.text}
            </Box>
          ))}
        </Typography>
      </Box>
    );
  };

  // Render timestamped view
  const renderTimestampedText = () => {
    const textStyles = {
      fontFamily: "IRANYekan, sans-serif",
      fontWeight: 300,
      fontSize: "16px",
      lineHeight: 1.5,
      letterSpacing: 0,
    };

    const numberStyles = {
      fontFamily: "IRANSansXFaNum, sans-serif",
      fontWeight: 300,
      fontSize: "16px",
      lineHeight: 1.5,
      letterSpacing: 0,
      textAlign: "right",
    };

    return (
      <Box
        sx={{
          p: 2,
          height: "320px",
          overflowY: "auto",
          fontFamily: "IRANYekan, sans-serif",
        }}
      >
        {segments.map((segment, index) => {
          const isActive =
            currentTime >= segment.startSec && currentTime <= segment.endSec;
          const isEven = index % 2 === 0;
          return (
            <Box
              key={index}
              sx={{
                height: "40px",
                mb: 1,
                display: "flex",
                alignItems: "center",
                backgroundColor: isEven ? "#FFFFFF" : "#F2F2F2",
                borderRadius: "25px",
                px: 2,
                py: 1,
                transition: "background 0.2s ease",
              }}
            >
              <Typography
                sx={{
                  ...numberStyles,
                  minWidth: "90px",
                  color: isActive ? "#118AD3" : "#5b5959",
                }}
              >
                {formatTime(segment.start)} - {formatTime(segment.end)}
              </Typography>

              <Typography
                sx={{
                  ...textStyles,
                  flex: 1,
                  mx: 1,
                  color: isActive ? "#118AD3" : "#000",
                }}
              >
                {segment.displayText}
              </Typography>
            </Box>
          );
        })}
      </Box>
    );
  };


    // Render footer
  const renderFooter = () => {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          p: 2,
          borderTop: "1px solid #e0e0e0",
          backgroundColor: "#f9f9f9",
        }}
      >
        <Typography
          sx={{
            fontFamily: "IRANYekan, sans-serif",
            fontWeight: 400,
            fontSize: "14px",
            color: "#626262",
          }}
        >
          مدت زمان: {sampleData?.duration || "0:00:00"}
        </Typography>
        
        <Typography
          sx={{
            fontFamily: "IRANYekan, sans-serif",
            fontWeight: 400,
            fontSize: "14px",
            color: "#626262",
          }}
        >
          {segments.length} بخش
        </Typography>
      </Box>
    );
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        width: "100%",
      }}
    >
      {!fileUploaded ? (
        <>
          <Box
            component="label"
            onClick={handleDropAreaClick}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "64px",
              height: "64px",
              borderRadius: "50%",
              backgroundColor: "#118AD3",
              cursor: "pointer",
            }}
            aria-label="Upload audio or video file"
            tabIndex={0}
            role="button"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                handleDropAreaClick();
              }
            }}
          >
            <input
              ref={inputRef}
              type="file"
              hidden
              accept="audio/*,video/*"
              onChange={handleFileSelect}
            />
            {tabdata.icon ? (
              <Box
                component="img"
                src={tabdata.icon}
                alt="Upload Icon"
                sx={{
                  width: "40px",
                  height: "40px",
                  filter: "brightness(0) saturate(100%) invert(100%)",
                }}
              />
            ) : (
              <Box sx={{ color: "white" }}>↑</Box>
            )}
          </Box>

          <Typography
            sx={{
              width: "276px",
              fontFamily: "IRANYekan, sans-serif",
              fontWeight: 300,
              fontSize: "16px",
              lineHeight: 1.5,
              letterSpacing: 0,
              textAlign: "center",
              color: "#626262",
              mt: 3,
            }}
          >
            برای بارگذاری فایل گفتاری (صوتی/تصویری)، دکمه را فشار دهید متن پیاده
            شده آن، در اینجا ظاهر می شود
          </Typography>
        </>
      ) : (
                <TranscriptTabs
          segments={sampleData.segments}
          currentTime={currentTime}
          extraAction={extraAction}
          duration={sampleData.duration}
          audioUrl={sampleData.url}
        />

      )}
    </Box>
  );
};

export default UploadFileContent;