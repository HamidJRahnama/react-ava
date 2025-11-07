import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  IconButton,
  Slider,
  Typography,
  Stack,
} from '@mui/material';
import {
  PlayArrow,
  Pause,
  Stop,
  VolumeUp,
  VolumeDown,
  VolumeOff,
} from '@mui/icons-material';

/**
 * Audio player component with controls for play, pause, stop, seek, and volume
 * @param {string} audioUrl - URL of the audio file
 * @param {function(number): void} onTimeUpdate - Callback for current playback time
 */
const AudioPlayer = ({ audioUrl, onTimeUpdate }) => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);

  // Format time to MM:SS
  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  // Get appropriate volume icon based on volume level
  const getVolumeIcon = () => {
    if (isMuted || volume === 0) return <VolumeOff />;
    if (volume < 0.5) return <VolumeDown />;
    return <VolumeUp />;
  };

  // Toggle play/pause
  const togglePlayPause = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // Stop playback and reset to beginning
  const handleStop = () => {
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
    setIsPlaying(false);
    setCurrentTime(0);
  };

  // Set duration when metadata loads
  const handleLoadedMetadata = () => {
    setDuration(audioRef.current.duration);
  };

  // Reset state when audio ends
  const handleEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);
  };

  // Update UI during seek for responsiveness
  const handleSeekChange = (event, newValue) => {
    setCurrentTime(newValue);
  };

  // Update actual audio position when user commits seek
  const handleSeekCommit = (event, newValue) => {
    audioRef.current.currentTime = newValue;
  };

  // Handle volume changes
  const handleVolumeChange = (event, newValue) => {
    setVolume(newValue);
    audioRef.current.volume = newValue;
    if (newValue > 0 && isMuted) {
      setIsMuted(false);
      audioRef.current.muted = false;
    }
  };

  // Toggle mute state
  const toggleMute = () => {
    setIsMuted(!isMuted);
    audioRef.current.muted = !isMuted;
  };

  // Sync time with audio element and notify parent
  useEffect(() => {
    const audio = audioRef.current;
    const updateTime = () => {
      const newTime = audio.currentTime;
      setCurrentTime(newTime);
      onTimeUpdate?.(newTime);
    };
    
    audio.addEventListener('timeupdate', updateTime);
    return () => {
      audio.removeEventListener('timeupdate', updateTime);
    };
  }, [onTimeUpdate]);

  return (
    <Box
      sx={{
        height: "20px",
        width: '79%',
        margin: 'auto',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 1.5,
        p: 1,
        backgroundColor: '#e9e9e9ff',
        borderRadius: '13px',
      }}
    >
      <audio
        ref={audioRef}
        src={audioUrl}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
      />

      <IconButton onClick={handleStop} sx={{ color: '#5b5959', '&:hover': { backgroundColor: 'rgba(91, 89, 89, 0.1)' } }} size="small">
        <Stop fontSize="small" />
      </IconButton>
      <IconButton onClick={togglePlayPause} sx={{ color: '#118AD3', '&:hover': { backgroundColor: 'rgba(17, 138, 211, 0.1)' } }} size="small">
        {isPlaying ? <Pause fontSize="small" /> : <PlayArrow fontSize="small" />}
      </IconButton>

      <Slider
        value={currentTime}
        max={duration || 100}
        onChange={handleSeekChange}
        onChangeCommitted={handleSeekCommit}
        size="small"
        sx={{ width: 120, color: '#118AD3', '& .MuiSlider-thumb': { width: 10, height: 10 } }}
      />
      <Typography sx={{ fontFamily: 'IRANSansXFaNum, sans-serif', fontWeight: 300, fontSize: '14px', color: '#5b5959', minWidth: '50px' }}>
        {formatTime(currentTime)}
      </Typography>

      <Stack direction="row" spacing={0.5} alignItems="center" sx={{ width: 80 }}>
        <IconButton onClick={toggleMute} sx={{ color: '#5b5959', padding: '2px' }} size="small">
          {getVolumeIcon()}
        </IconButton>
        <Slider
          aria-label="Volume"
          value={isMuted ? 0 : volume}
          onChange={handleVolumeChange}
          min={0}
          max={1}
          step={0.1}
          size="small"
          sx={{ color: '#5b5959', '& .MuiSlider-thumb': { width: 8, height: 8 } }}
        />
      </Stack>
    </Box>
  );
};

export default AudioPlayer;