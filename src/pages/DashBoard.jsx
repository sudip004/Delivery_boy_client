import React from 'react'
import useLocationTracker from '../component/useLocationTracker';
import { useEffect } from 'react';
import { useState } from 'react';
import axios from "axios"
import UserStore from '../../store/userStore';


const DashBoard = () => {

  const {user,fetchUser} = UserStore()
  console.log("user is ",user);
  

  const [deliveryData, setdeliveryData] = useState([])

  var BOY_ID = user?.id;

  const isOutForDelivery = deliveryData.some(
    order => order.orderStatus === "OutForDelivery"
  );
  useLocationTracker({
    enabled: isOutForDelivery,
    boyId: BOY_ID
  });



  const handleOrderStatusUpdate = async (orderId, newStatus) => {
    if (!newStatus) return;

    // optimistic UI
    setdeliveryData(prev =>
      prev.map(o =>
        o._id === orderId ? { ...o, orderStatus: newStatus } : o
      )
    );

    try {
      await axios.patch(
        `${import.meta.env.VITE_BASE_URL_SERVER}/boyupdatestatus/${BOY_ID}`,
        {
          orderId,
          orderStatus: newStatus
        },
        { withCredentials: true }
      );

      // remove order from UI if completed
      if (newStatus === "Delivered" || newStatus === "Cancelled") {
        setdeliveryData(prev =>
          prev.filter(o => o._id !== orderId)
        );
      }

    } catch (err) {
      console.error(err);
    }
  };


  useEffect(() => {
    if(!user){
      fetchUser()
    }
    const loadData = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_BASE_URL_SERVER}/assign-orders/${BOY_ID}`,
          { withCredentials: true }
        );
        console.log(res.data);

        setdeliveryData(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    loadData();
  }, []);

  console.log("del" + deliveryData);


  return (
    <>

      <div className="min-h-screen bg-black text-white flex flex-col md:flex-row">

        {/* SIDEBAR */}
        <aside className="md:w-[260px] w-full border-b md:border-b-0 md:border-r border-white/10 p-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-white/20" />
            <div>
              <h4 className="font-medium">Sudip Basak</h4>
              <p className="text-xs text-white/60">Delivery Partner</p>
            </div>
          </div>

          <nav className="flex md:flex-col gap-2 text-sm overflow-x-auto">
            <NavItem active label="Dashboard" />
            <NavItem label="Orders" />
            <NavItem label="Earnings" />
            <NavItem label="Profile" />
          </nav>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 p-4 md:p-6">

          {/* HEADER */}
          <header className="mb-6">
            <h1 className="text-xl md:text-2xl font-semibold">Dashboard</h1>
            <p className="text-sm text-white/60">
              Delivery & earnings overview
            </p>
          </header>

          {/* STATS */}
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Stat title="Total Earnings" value="₹48,500" />
            <Stat title="This Month" value="₹12,300" />
            <Stat title="Completed" value="128" />
            <Stat title="Remaining" value="6" />
          </section>

          {/* PROGRESS */}
          <section className="mb-8">
            <h3 className="font-medium mb-4">Monthly Progress</h3>
            <Progress label="Completed" value={82} />
            <Progress label="In Progress" value={13} />
            <Progress label="Cancelled" value={5} />
          </section>

          {/* ORDERS */}
          <section>
            <h3 className="font-medium mb-4">Active Orders</h3>

            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-white/10 rounded-lg overflow-hidden">
                <thead className="bg-white/5">
                  <tr>
                    <th className="px-3 py-2 text-left">Order</th>
                    <th className="px-3 py-2 text-left">Amount</th>
                    <th className="px-3 py-2 text-left">Status</th>
                    <th className="px-3 py-2 text-left">Update</th>
                  </tr>
                </thead>
                <tbody>
                  {deliveryData.length > 0 ? (
                    deliveryData.map((ele) => (
                      <OrderRow
                        key={ele._id}
                        id={ele._id}
                        amount={ele.amount}
                        status={ele.orderStatus}
                        onStatusChange={handleOrderStatusUpdate}
                      />
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center py-4 text-white/50">
                        No active orders
                      </td>
                    </tr>
                  )}
                </tbody>

              </table>
            </div>
          </section>

        </main>
      </div>

    </>
  )
}



const NavItem = ({ label, active }) => (
  <div
    className={`px-3 py-2 rounded-md whitespace-nowrap cursor-pointer
      ${active ? "bg-white/10 font-medium" : "hover:bg-white/5"}
    `}
  >
    {label}
  </div>
);

const Stat = ({ title, value }) => (
  <div className="border border-white/10 rounded-lg p-4">
    <p className="text-xs text-white/60">{title}</p>
    <p className="text-lg md:text-xl font-semibold mt-1">{value}</p>
  </div>
);

const Progress = ({ label, value }) => (
  <div className="mb-3">
    <div className="flex justify-between text-xs text-white/60 mb-1">
      <span>{label}</span>
      <span>{value}%</span>
    </div>
    <div className="h-1.5 bg-white/10 rounded">
      <div
        className="h-1.5 bg-white rounded"
        style={{ width: `${value}%` }}
      />
    </div>
  </div>
);

const OrderRow = ({ id, amount, status, onStatusChange }) => (
  <tr className="border-t border-white/10">
    <td className="px-3 py-2">{id}</td>
    <td className="px-3 py-2">{amount}</td>
    <td className="px-3 py-2 text-white/70">{status}</td>
    <td className="px-3 py-2">
      <select
        className="bg-black border border-white/20 rounded px-2 py-1 text-xs text-white"
        value=""
        onChange={(e) => onStatusChange(id, e.target.value)}
      >
        <option value="">Update</option>
        <option value="OutForDelivery">Out For Delivery</option>
        <option value="Delivered">Delivered</option>
        <option value="Cancelled">Cancel</option>
      </select>

    </td>
  </tr>
);



export default DashBoard