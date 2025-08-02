// pages/EventsPage.tsx
import Head from 'next/head';
import Link from 'next/link';
import { FC } from 'react';
// src/eventsData.ts
const eventData = [
    {
      eventName: 'Engagement',
      description: '4 Rooms, 1 Hall with Decoration',
      charge: '40,000',
    },
    {
      eventName: 'Meeting',
      description: 'Only Hall (5-6 hrs)',
      charge: '15,000',
    },
    {
      eventName: 'Birthday',
      description: 'Only Hall with Decoration',
      charge: '20,000',
    },
    {
      eventName: 'Engagement',
      description: '4 rooms, Big Hall with Decoration',
      charge: '60,000',
    },
    {
      eventName: 'Engagement',
      description: '8 rooms, 2 Halls with Decoration',
      charge: '60,000',
    },
    {
      eventName: 'Resort ',
      description: 'Full Wedding Setup',
      charge: '2,11,000',
    },
  ];
  

const EventsPage: FC = () => {
  return (
    <div className="container p-4 mx-auto mt-[73px]">
      <Head>
        <title>Events Page</title>
      </Head>

      <h1 className="text-3xl font-bold text-center ">Events and Charges</h1>

      <div className="hidden w-full sm:block">
      <div className='flex flex-row items-center justify-center gap-3 sm:w-full px-80'>
        <hr className="h-1 mx-auto my-4 bg-gray-900 border-0 rounded sm:w-full md:my-10 dark:bg-gray-700"></hr>
        <img src='/logo.jpg' className='w-10 h-10 rounded-full' />
        <hr className="h-1 mx-auto my-4 bg-gray-900 border-0 rounded sm:w-full md:my-10 dark:bg-gray-700"></hr>
      </div>
      </div>

      <table className="min-w-full bg-white border border-gray-300">
        <thead>
          <tr>
            <th className="px-4 py-2 border-b">Event</th>
            <th className="px-4 py-2 border-b">Description</th>
            <th className="px-4 py-2 border-b">Charge</th>
          </tr>
        </thead>
        <tbody>
          {eventData.map((event, index) => (
            <tr key={index}>
              <td className="px-4 py-2 border-b">{event.eventName}</td>
              <td className="px-4 py-2 border-b">{event.description}</td>
              <td className="px-4 py-2 border-b">{event.charge}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className='flex flex-col items-center justify-center p-2 rounded-xl'>
        <Link href={"/contact"}>
        <button className='p-2 font-bold text-gray-900 bg-yellow-500 hover:bg-yellow-600 rounded-xl'>
            Book Event
        </button>
        </Link>
      </div>
    </div>
  );
};

export default EventsPage;
