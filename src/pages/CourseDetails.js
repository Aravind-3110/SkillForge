import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import YouTube from 'react-youtube';
import './Courses.css';

const CourseDetails = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const user = JSON.parse(localStorage.getItem('user'));
  const [watchedPercent, setWatchedPercent] = useState(0);

  useEffect(() => {
    axios.get(`http://localhost:8080/api/courses/${id}`)
      .then(res => setCourse(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const handleProgressUpdate = (percentage) => {
    axios.put(`http://localhost:8080/api/progress/${user.id}/${id}`, {
      percentage: Math.floor(percentage)
    })
      .then(() => console.log('Progress saved:', percentage + '%'))
      .catch(err => console.error('Error saving progress:', err));
  };

  const onPlayerStateChange = (event) => {
    const player = event.target;
    if (event.data === 1) { // Playing
      const interval = setInterval(() => {
        const current = player.getCurrentTime();
        const total = player.getDuration();
        const percent = (current / total) * 100;
        setWatchedPercent(percent);
        handleProgressUpdate(percent);

        // stop tracking when video ends or user navigates away
        if (percent >= 100 || player.getPlayerState() === 0) {
          clearInterval(interval);
        }
      }, 5000); // track every 5 seconds
    }
  };

  if (!course) return <div>Loading...</div>;

  return (
    <div className="course-detail-container">
      <h2 className="course-detail-title">{course.title}</h2>
      <p><strong>Instructor:</strong> {course.instructor}</p>
      <p>{course.content || "No detailed content available."}</p>

      {course.youtubeLink ? (
        <div className="video-wrapper">
          <YouTube
            videoId={course.youtubeLink.split("v=")[1]}
            onStateChange={onPlayerStateChange}
            opts={{ playerVars: { autoplay: 0, modestbranding: 1 } }}
          />
          <p>⏱️ Watched: {Math.floor(watchedPercent)}%</p>
        </div>
      ) : (
        <p>No video available.</p>
      )}
    </div>
  );
};

export default CourseDetails;
