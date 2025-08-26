import { useState, useEffect } from "react";
import axios from "axios";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [newOrder, setNewOrder] = useState({
    symbol: "",
    token: "",
    side: "BUY",
    order_type: "MARKET",
    quantity: "",
    price: "",
    stop_loss: "",
    target: "",
    product: "CNC",
    validity: "DAY",
  });

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/orders/");
      setOrders(res.data);
    } catch (err) {
      console.error("Error fetching orders:", err);
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 30000); // refresh every 30s
    return () => clearInterval(interval);
  }, []);

  const placeOrder = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8000/api/orders/", newOrder);
      fetchOrders();
      setNewOrder({
        symbol: "",
        token: "",
        side: "BUY",
        order_type: "MARKET",
        quantity: "",
        price: "",
        stop_loss: "",
        target: "",
        product: "CNC",
        validity: "DAY",
      });
      document.getElementById("newOrderModalClose").click();
    } catch (err) {
      console.error("Error placing order:", err);
    }
  };

  const cancelOrder = async (orderId) => {
    if (window.confirm("Are you sure you want to cancel this order?")) {
      try {
        await axios.post(`http://localhost:8000/api/orders/${orderId}/cancel/`);
        fetchOrders();
      } catch (err) {
        console.error("Cancel order failed:", err);
      }
    }
  };

  return (
    <div className="container-fluid">
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3 mb-0">
          <i className="bi bi-list-check"></i> Orders
        </h1>
        <button
          className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#newOrderModal"
        >
          <i className="bi bi-plus-circle"></i> New Order
        </button>
      </div>

      {/* Order Form Card */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">
                <i className="bi bi-plus-circle"></i> Place New Order
              </h5>
            </div>
            <div className="card-body">
              <form onSubmit={placeOrder}>
                <div className="row">
                  <div className="col-md-3">
                    <input
                      className="form-control"
                      placeholder="Symbol"
                      value={newOrder.symbol}
                      onChange={(e) =>
                        setNewOrder({ ...newOrder, symbol: e.target.value })
                      }
                    />
                  </div>
                  <div className="col-md-3">
                    <input
                      className="form-control"
                      placeholder="Token"
                      value={newOrder.token}
                      onChange={(e) =>
                        setNewOrder({ ...newOrder, token: e.target.value })
                      }
                    />
                  </div>
                  <div className="col-md-3">
                    <select
                      className="form-select"
                      value={newOrder.side}
                      onChange={(e) =>
                        setNewOrder({ ...newOrder, side: e.target.value })
                      }
                    >
                      <option value="BUY">BUY</option>
                      <option value="SELL">SELL</option>
                    </select>
                  </div>
                  <div className="col-md-3">
                    <select
                      className="form-select"
                      value={newOrder.order_type}
                      onChange={(e) =>
                        setNewOrder({ ...newOrder, order_type: e.target.value })
                      }
                    >
                      <option value="MARKET">MARKET</option>
                      <option value="LIMIT">LIMIT</option>
                    </select>
                  </div>
                </div>
                <div className="row mt-2">
                  <div className="col-md-3">
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Quantity"
                      value={newOrder.quantity}
                      onChange={(e) =>
                        setNewOrder({ ...newOrder, quantity: e.target.value })
                      }
                    />
                  </div>
                  <div className="col-md-3">
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Price"
                      value={newOrder.price}
                      onChange={(e) =>
                        setNewOrder({ ...newOrder, price: e.target.value })
                      }
                    />
                  </div>
                  <div className="col-md-3">
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Stop Loss"
                      value={newOrder.stop_loss}
                      onChange={(e) =>
                        setNewOrder({ ...newOrder, stop_loss: e.target.value })
                      }
                    />
                  </div>
                  <div className="col-md-3">
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Target"
                      value={newOrder.target}
                      onChange={(e) =>
                        setNewOrder({ ...newOrder, target: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="row mt-2">
                  <div className="col-md-6">
                    <select
                      className="form-select"
                      value={newOrder.product}
                      onChange={(e) =>
                        setNewOrder({ ...newOrder, product: e.target.value })
                      }
                    >
                      <option value="CNC">CNC</option>
                      <option value="MIS">MIS</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <select
                      className="form-select"
                      value={newOrder.validity}
                      onChange={(e) =>
                        setNewOrder({ ...newOrder, validity: e.target.value })
                      }
                    >
                      <option value="DAY">DAY</option>
                      <option value="IOC">IOC</option>
                    </select>
                  </div>
                </div>
                <div className="text-end mt-3">
                  <button type="submit" className="btn btn-primary">
                    <i className="bi bi-send"></i> Place Order
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Orders History */}
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">
                <i className="bi bi-clock-history"></i> Order History
              </h5>
            </div>
            <div className="card-body">
              {orders.length > 0 ? (
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Symbol</th>
                        <th>Side</th>
                        <th>Type</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Status</th>
                        <th>Created</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.order_id}>
                          <td><strong>{order.order_id}</strong></td>
                          <td>
                            <strong>{order.symbol}</strong>
                            <br />
                            <small className="text-muted">
                              Token: {order.token}
                            </small>
                          </td>
                          <td>
                            <span
                              className={`badge ${
                                order.side === "BUY" ? "bg-success" : "bg-danger"
                              }`}
                            >
                              {order.side}
                            </span>
                          </td>
                          <td>
                            <span className="badge bg-info">{order.order_type}</span>
                          </td>
                          <td>{order.quantity}</td>
                          <td>₹{order.price.toFixed(2)}</td>
                          <td>
                            <span
                              className={`badge ${
                                order.status === "OPEN"
                                  ? "bg-warning"
                                  : order.status === "FILLED"
                                  ? "bg-success"
                                  : order.status === "CANCELLED"
                                  ? "bg-danger"
                                  : "bg-secondary"
                              }`}
                            >
                              {order.status}
                            </span>
                          </td>
                          <td>{order.created_at}</td>
                          <td>
                            {order.status === "OPEN" ? (
                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => cancelOrder(order.order_id)}
                              >
                                <i className="bi bi-x-circle"></i> Cancel
                              </button>
                            ) : (
                              <span className="text-muted">-</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-4">
                  <i className="bi bi-list-check display-4 text-muted mb-3"></i>
                  <h5 className="text-muted">No orders found</h5>
                  <p className="text-muted">
                    Place your first order to get started
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* New Order Modal */}
      <div
        className="modal fade"
        id="newOrderModal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Place New Order</h5>
              <button
                id="newOrderModalClose"
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>
            <div className="modal-body">
              {/* Same form fields as above but inside modal */}
              <form onSubmit={placeOrder} id="modalOrderForm">
                <div className="row">
                  <div className="col-md-6">
                    <input
                      className="form-control"
                      placeholder="Symbol"
                      value={newOrder.symbol}
                      onChange={(e) =>
                        setNewOrder({ ...newOrder, symbol: e.target.value })
                      }
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      className="form-control"
                      placeholder="Token"
                      value={newOrder.token}
                      onChange={(e) =>
                        setNewOrder({ ...newOrder, token: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="row mt-2">
                  <div className="col-md-6">
                    <select
                      className="form-select"
                      value={newOrder.side}
                      onChange={(e) =>
                        setNewOrder({ ...newOrder, side: e.target.value })
                      }
                    >
                      <option value="BUY">BUY</option>
                      <option value="SELL">SELL</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <select
                      className="form-select"
                      value={newOrder.order_type}
                      onChange={(e) =>
                        setNewOrder({ ...newOrder, order_type: e.target.value })
                      }
                    >
                      <option value="MARKET">MARKET</option>
                      <option value="LIMIT">LIMIT</option>
                    </select>
                  </div>
                </div>
                <div className="text-end mt-3">
                  <button
                    type="submit"
                    form="modalOrderForm"
                    className="btn btn-primary"
                  >
                    <i className="bi bi-send"></i> Place Order
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
