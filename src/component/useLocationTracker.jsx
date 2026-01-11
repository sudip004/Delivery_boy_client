import { useEffect, useRef } from "react";
import axios from "axios";

function useLocationTracker({ enabled, boyId }) {
  const intervalRef = useRef(null);

  

  useEffect(() => {
    if (!enabled) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    const sendLocation = () => {
      if (!navigator.geolocation) return;

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          console.log("loaction",latitude,longitude);
          

          try {
            await axios.patch(
              `${import.meta.env.VITE_BASE_URL_SERVER}/update-order-boylocation`,
              {
                boyId,
                location: { latitude, longitude }
              },
              { withCredentials: true }
            );
          } catch (err) {
            console.error("Location update failed", err.message);
          }
        },
        (err) => console.error(err.message),
        { enableHighAccuracy: true, timeout: 10000 }
      );
    };

    // send immediately
    sendLocation();

    // every 3 minutes
    intervalRef.current = setInterval(sendLocation, 3 * 1000);

    return () => {
      clearInterval(intervalRef.current);
    };
  }, [enabled, boyId]);
}

export default useLocationTracker;
