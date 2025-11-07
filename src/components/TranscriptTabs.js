import { Box, Typography, Tabs, Tab } from '@mui/material';
import { useState, useMemo } from 'react';
import TextIcon from "../assets/images/text-icon.svg";
import TimeIcon from '../assets/images/time-icon.svg';
import AudioPlayer from './AudioPlayer';

// TODO: Consider moving time utilities to a shared file (e.g., `utils/time.js`) to avoid duplication.
/**
 * Converts a time string (hh:mm:ss, mm:ss, or ss) into total seconds.
 * @param {string} timeStr - The time string to convert.
 * @returns {number} The total time in seconds.
 */
const timeToSeconds = (timeStr = "00:00:00.000") => {
  if (!timeStr) return 0;
  const parts = timeStr.split(":").map((p) => p.trim());
  if (parts.length === 3) { // hh:mm:ss
    return (parseInt(parts[0], 10) || 0) * 3600 + (parseInt(parts[1], 10) || 0) * 60 + (parseFloat(parts[2]) || 0);
  }
  if (parts.length === 2) { // mm:ss
    return (parseInt(parts[0], 10) || 0) * 60 + (parseFloat(parts[1]) || 0);
  }
  return parseFloat(parts[0]) || 0; // ss
};

/**
 * Formats a time string into a more readable mm:ss or hh:mm:ss format.
 * @param {string} timeStr - The original time string.
 * @returns {string} The formatted time string.
 */
const formatTime = (timeStr = "00:00:00.000") => {
  if (!timeStr) return "00:00";
  const parts = timeStr.split(":");
  const hours = parts.length === 3 ? parseInt(parts[0], 10) || 0 : 0;
  const minutes = parts.length === 3 ? (parts[1] || "0").padStart(2, "0") : (parts[0] || "0").padStart(2, "0");
  const seconds = Math.floor(parseFloat(parts.length === 3 ? parts[2] : parts[1]) || 0).toString().padStart(2, "0");

  return hours > 0
    ? `${String(hours).padStart(2, "0")}:${minutes}:${seconds}`
    : `${minutes}:${seconds}`;
};


const TranscriptTabs = ({
  segments = [], // Array of transcript segments: [{ start, end, text }].
  currentTime = 0, // Current playback time from an external source (in seconds).
  extraAction = null, // A React node for extra actions (e.g., buttons).
  duration = "0:00:00", // Total duration of the audio.
  audioUrl = null, // URL of the audio file for the built-in player.
}) => {
  const [internalTabValue, setInternalTabValue] = useState(0);
  const [playerCurrentTime, setPlayerCurrentTime] = useState(0);

  // Memoize the segments to avoid re-calculating on every render.
  // This improves performance, especially for long transcripts.
  const parsedSegments = useMemo(
    () =>
      segments.map((seg) => ({
        ...seg,
        startSec: timeToSeconds(seg.start),
        endSec: timeToSeconds(seg.end),
        displayText: seg.text && seg.text.trim() !== "" ? seg.text : "[---]",
      })),
    [segments]
  );

  const handleInternalTabChange = (_, newValue) => setInternalTabValue(newValue);

  // Use the player's time if an audioUrl is provided, otherwise use the external currentTime prop.
  const effectiveCurrentTime = audioUrl ? playerCurrentTime : currentTime;

  // Renders the transcript without timestamps, highlighting the active segment.
  const renderSimpleText = () => (
    <Box sx={{ p: 2, height: "90%", overflow: "auto", display: "flex", flexDirection: "column" }}>
      <Typography component="p" sx={{ fontFamily: "IRANYekan, sans-serif", fontWeight: 300, fontSize: "16px", lineHeight: 1.5, whiteSpace: "pre-wrap" }}>
        {parsedSegments.map((s, i) => (
          <Box
            key={i}
            component="span"
            sx={{
              color: effectiveCurrentTime >= s.startSec && effectiveCurrentTime <= s.endSec ? "#00BA9F" : "#000",
              transition: "color 0.3s ease",
              mx: 0.3,
            }}
          >
            {s.displayText}
          </Box>
        ))}
      </Typography>
    </Box>
  );

  // Renders the transcript with timestamps, highlighting the active segment.
  const renderTimestampedText = () => {
    const textStyles = { fontFamily: "IRANYekan, sans-serif", fontWeight: 300, fontSize: "16px", lineHeight: 1.5 };
    const numberStyles = { fontFamily: "IRANSansXFaNum, sans-serif", fontWeight: 300, fontSize: "16px", lineHeight: 1.5, textAlign: "right" };

    return (
      <Box sx={{ p: 2, height: "90%", overflowY: "auto" }}>
        {parsedSegments.map((segment, index) => {
          const isActive = effectiveCurrentTime >= segment.startSec && effectiveCurrentTime <= segment.endSec;
          const isEven = index % 2 === 0;
          return (
            <Box
              key={index}
              sx={{
                height: "40px", mb: 1, display: "flex", alignItems: "center",
                backgroundColor: isEven ? "#FFFFFF" : "#F2F2F2", borderRadius: "25px", px: 2, py: 1,
                transition: "background 0.2s ease",
              }}
            >
              <Typography sx={{ ...numberStyles, minWidth: "90px", color: isActive ? "#118AD3" : "#5b5959" }}>
                {formatTime(segment.start)} - {formatTime(segment.end)}
              </Typography>
              <Typography sx={{ ...textStyles, flex: 1, mx: 1, color: isActive ? "#118AD3" : "#000" }}>
                {segment.displayText}
              </Typography>
            </Box>
          );
        })}
      </Box>
    );
  };

  // Renders the footer, which contains the audio player if an audioUrl is provided.
  const renderFooter = () => (
    <Box
      sx={{
        direction: 'rtl', // Ensures right-to-left layout for footer content.
        display: "flex", justifyContent: "space-between", alignItems: "center",
        p: 2, borderTop: "1px solid #e0e0e0", backgroundColor: "#f9f9f9",
      }}
    >
      {audioUrl && <AudioPlayer audioUrl={audioUrl} onTimeUpdate={setPlayerCurrentTime} />}
    </Box>
  );

  return (
    <Box sx={{ width: "100%", height: "100%", display: "flex", flexDirection: "column" }}>
      {/* --- Header with Tabs and Extra Actions --- */}
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #e0e0e0", flexShrink: 0 }}>
        <Tabs value={internalTabValue} onChange={handleInternalTabChange} sx={{ minHeight: "40px", "& .MuiTab-root": { fontFamily: "IRANYekan, sans-serif", minWidth: "auto", px: 2 }, "& .Mui-selected": { color: "#000" }, "& .MuiTabs-indicator": { backgroundColor: "#000", height: "2px" } }}>
          <Tab icon={<Box component="img" src={TextIcon} alt="Simple Text" sx={{ width: 18, mr: 1, filter: internalTabValue === 0 ? "brightness(0)" : "grayscale(100%) brightness(60%)", transition: "filter 0.2s ease-in-out" }} />} iconPosition="start" label="متن ساده" />
          <Tab icon={<Box component="img" src={TimeIcon} alt="Timestamped Text" sx={{ width: 18, mr: 1, filter: internalTabValue === 1 ? "brightness(0)" : "grayscale(100%) brightness(60%)", transition: "filter 0.2s ease-in-out" }} />} iconPosition="start" label="متن زمانبندی شده" />
        </Tabs>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, margin: "15px" }}>{extraAction}</Box>
      </Box>

      {/* --- Content Area --- */}
      <Box sx={{ width: "100%", flex: 1, overflow: "hidden" }}>
        {internalTabValue === 0 && renderSimpleText()}
        {internalTabValue === 1 && renderTimestampedText()}
      </Box>

      {/* --- Footer --- */}
      <Box sx={{ flexShrink: 0 }}>{renderFooter()}</Box>
    </Box>
  );
};

export default TranscriptTabs;