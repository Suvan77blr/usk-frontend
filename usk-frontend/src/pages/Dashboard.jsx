import { useEffect, useState } from "react";
import axios from "axios";
import { Line, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  PointElement,
} from "chart.js";

ChartJS.register(
  LineElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  PointElement
);

export default function Dashboard() {
  const [summary, setSummary] = useState({
    total_positions: 0,
    total_pnl: 0,
    risk_tolerance: "Medium",
    default_leverage: 1,
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [recentTrades, setRecentTrades] = useState([]);
  const [positions, setPositions] = useState([]);

  // Fetch dashboard data from Django API
  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/dashboard/");
      setSummary(res.data.summary);
      setRecentOrders(res.data.recent_orders);
      setRecentTrades(res.data.recent_trades);
      setPositions(res.data.positions);
    } catch (err) {
      console.error("Failed to fetch dashboard data", err);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000); // auto-refresh every 30s
    return () => clearInterval(interval);
  }, []);

  // Chart Data
  const portfolioData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Portfolio Value",
        data: [10000, 10500, 10200, 10800, 11200, 11500],
        borderColor: "rgb(75, 192, 192)",
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        tension: 0.1,
      },
    ],
  };

  const positionData = {
    labels: ["Equity", "F&O", "Currency", "Commodity"],
    datasets: [
      {
        data: [40, 30, 20, 10],
        backgroundColor: [
          "rgba(255, 99, 132, 0.8)",
          "rgba(54, 162, 235, 0.8)",
          "rgba(255, 205, 86, 0.8)",
          "rgba(75, 192, 192, 0.8)",
        ],
      },
    ],
  };

  return (
    <div className="container-fluid">
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3 mb-0">
          <i className="bi bi-speedometer2"></i> Dashboard
        </h1>
        <button className="btn btn-primary" onClick={fetchData}>
          <i className="bi bi-arrow-clockwise"></i> Sync Data
        </button>
      </div>

      {/* Portfolio Summary Cards */}
      <div className="row mb-4">
        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card bg-primary text-white h-100">
            <div className="card-body text-center">
              <i className="bi bi-briefcase display-6 mb-3"></i>
              <h4 className="card-title">Total Positions</h4>
              <h2 className="mb-0">{summary.total_positions}</h2>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card bg-success text-white h-100">
            <div className="card-body text-center">
              <i className="bi bi-graph-up display-6 mb-3"></i>
              <h4 className="card-title">Total P&L</h4>
              <h2 className="mb-0">₹{summary.total_pnl.toFixed(2)}</h2>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card bg-info text-white h-100">
            <div className="card-body text-center">
              <i className="bi bi-shield-check display-6 mb-3"></i>
              <h4 className="card-title">Risk Level</h4>
              <h2 className="mb-0">{summary.risk_tolerance}</h2>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card bg-warning text-white h-100">
            <div className="card-body text-center">
              <i className="bi bi-gear display-6 mb-3"></i>
              <h4 className="card-title">Default Leverage</h4>
              <h2 className="mb-0">{summary.default_leverage}x</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="row mb-4">
        <div className="col-xl-8 col-lg-7">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">
                <i className="bi bi-graph-up"></i> Portfolio Performance
              </h5>
            </div>
            <div className="card-body">
              <Line data={portfolioData} />
            </div>
          </div>
        </div>

        <div className="col-xl-4 col-lg-5">
          <div className="card shadow mb-4">
            <div className="card-header py-3">
              <h6 className="m-0 font-weight-bold text-primary">
                Position Distribution
              </h6>
            </div>
            <div className="card-body">
              <Doughnut data={positionData} />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="row">
        <div className="col-lg-6">
          <div className="card shadow mb-4">
            <div className="card-header py-3">
              <h6 className="m-0 font-weight-bold text-primary">Recent Orders</h6>
            </div>
            <div className="card-body">
              {recentOrders.length > 0 ? (
                <div className="table-responsive">
                  <table className="table table-bordered">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Side</th>
                        <th>Status</th>
                        <th>Created</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map((order) => (
                        <tr key={order.order_id}>
                          <td>{order.order_id}</td>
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
                            <span className={`status-badge status-${order.status.toLowerCase()}`}>
                              {order.status}
                            </span>
                          </td>
                          <td>{order.created_at}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-muted">No recent orders</p>
              )}
            </div>
          </div>
        </div>

        {/* Recent Trades */}
        <div className="col-lg-6">
          <div className="card shadow mb-4">
            <div className="card-header py-3">
              <h6 className="m-0 font-weight-bold text-primary">Recent Trades</h6>
            </div>
            <div className="card-body">
              {recentTrades.length > 0 ? (
                <div className="table-responsive">
                  <table className="table table-bordered">
                    <thead>
                      <tr>
                        <th>Trade ID</th>
                        <th>Side</th>
                        <th>Price</th>
                        <th>Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentTrades.map((trade) => (
                        <tr key={trade.trade_id}>
                          <td>{trade.trade_id}</td>
                          <td>
                            <span
                              className={`badge ${
                                trade.side === "BUY" ? "bg-success" : "bg-danger"
                              }`}
                            >
                              {trade.side}
                            </span>
                          </td>
                          <td>₹{trade.price.toFixed(2)}</td>
                          <td>{trade.timestamp}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-muted">No recent trades</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Current Positions */}
      <div className="row">
        <div className="col-12">
          <div className="card shadow mb-4">
            <div className="card-header py-3">
              <h6 className="m-0 font-weight-bold text-primary">
                Current Positions
              </h6>
            </div>
            <div className="card-body">
              {positions.length > 0 ? (
                <div className="table-responsive">
                  <table className="table table-bordered">
                    <thead>
                      <tr>
                        <th>Token</th>
                        <th>Quantity</th>
                        <th>Avg Price</th>
                        <th>Current Value</th>
                        <th>P&L</th>
                        <th>P&L %</th>
                        <th>Updated</th>
                      </tr>
                    </thead>
                    <tbody>
                      {positions.map((pos) => (
                        <tr key={pos.token}>
                          <td>{pos.token}</td>
                          <td>{pos.quantity.toFixed(2)}</td>
                          <td>₹{pos.avg_price?.toFixed(2) || "-"}</td>
                          <td>₹{pos.current_value?.toFixed(2) || "-"}</td>
                          <td
                            className={
                              pos.pnl > 0
                                ? "text-success"
                                : pos.pnl < 0
                                ? "text-danger"
                                : ""
                            }
                          >
                            ₹{pos.pnl?.toFixed(2) || "-"}
                          </td>
                          <td
                            className={
                              pos.pnl_percent > 0
                                ? "text-success"
                                : pos.pnl_percent < 0
                                ? "text-danger"
                                : ""
                            }
                          >
                            {pos.pnl_percent?.toFixed(2) || "-"}%
                          </td>
                          <td>{pos.updated_at}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-muted">No current positions</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
