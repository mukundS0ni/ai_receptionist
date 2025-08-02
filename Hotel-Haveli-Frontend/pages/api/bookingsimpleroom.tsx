  // api/bookings.ts
  const sendForRoomPostRequest = async (bookingData: any) => {
    try {
      const response = await fetch(`http://localhost:1337/api/bookingrooms`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          data: bookingData,
        }),
      });
  
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error:', error);
      throw new Error('Failed to send POST request');
    }
  };
  
  export default sendForRoomPostRequest;
  