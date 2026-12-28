import { useEffect, useState } from "react";
import axios from "axios";
import moment from "moment";
import { toast } from "react-toastify";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  LinearScale,
  PointElement,
  LineElement,
  Legend,
} from 'chart.js';
import { Doughnut, Scatter } from 'react-chartjs-2';

ChartJS.register(
  ArcElement,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

const Home = () => {
  const [monthlyData, setMonthlyData] = useState([]);
  const [expenseCategoryObj, setExpenseCategoryObj] = useState({categories: [],
  total: 0,
  month: null,
  year: null});
  const [expenseList, setExpenseList] = useState([]);
  const [expenseCategoryMonth, setExpenseCategoryMonth] = useState(moment().format("YYYY-MM"));
  const [dailyExpenseMonth, setDailyExpenseMonth] = useState(moment().format("YYYY-MM"));

  const getToken = () => {
    const userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
    return userInfo.token;
  };

  const modifiedDate = (date) => {
    return moment(date, "YYYY-MM").format('MMMM, YYYY');
  }

  const getExpenseMonthlyList = () => {
    axios
      .get("/api/expenses/dashboard/monthly", {
        headers: { Authorization: `${getToken()}` }
      })
      .then((response) => {
        setMonthlyData(response.data.data);
      })
      .catch((error) => {
        console.log("error", error);
        toast.error("Unable to get monthly data");
      });
  };

  const getExpenseByCategory = (monthParam, yearParam) => {
    axios
      .get("/api/expenses/dashboard/by-category", {
        headers: { Authorization: `${getToken()}` },
        params: {
          month: monthParam,
          year: yearParam
        }
      })
      .then((response) => {
        setExpenseCategoryObj(response.data.data);
      })
      .catch((error) => {
        console.log("error", error);
        toast.error("Unable to get monthly data");
      });
  };

  const getExpenseList = (monthParam, yearParam) => {
    axios
      .get("/api/expenses", {
        headers: { Authorization: `${getToken()}` },
        params: {
          month: monthParam,
          year: yearParam
        }
      })
      .then((response) => {
        console.log("dailyExpenseMonth", response);
        setExpenseList(response.data.data);
      })
      .catch((error) => {
        console.log("error", error);
        toast.error("Unable to get Expenses");
      });
  };

  const handleCategoryByMonthSearch = () => {
    const date = moment(expenseCategoryMonth, "YYYY-MM").format("YYYY-M");
    const modifiedYear = date.split('-')[0];
    const modifiedMonth = date.split('-')[1];
    getExpenseByCategory(modifiedMonth, modifiedYear);
  };

  const handleDailyExpenseByMonthSearch = () => {
    const date = moment(dailyExpenseMonth, "YYYY-MM").format("YYYY-M");
    const modifiedYear = date.split('-')[0];
    const modifiedMonth = date.split('-')[1];
    getExpenseList(modifiedMonth, modifiedYear);
  };

  useEffect(() => {
    getExpenseMonthlyList();
    const expenseCategoryDate = moment(expenseCategoryMonth, "YYYY-MM").format("YYYY-M");
    const dailyExpenseDate = moment(dailyExpenseMonth, "YYYY-MM").format("YYYY-M");
    const modifiedExpenseCategoryYear = expenseCategoryDate.split('-')[0];
    const modifiedExpenseCategoryMonth = expenseCategoryDate.split('-')[1];
    const modifiedDailyExpenseYear = dailyExpenseDate.split('-')[0];
    const modifiedDailyExpenseMonth = dailyExpenseDate.split('-')[1];
    getExpenseByCategory(modifiedExpenseCategoryMonth, modifiedExpenseCategoryYear);
    getExpenseList(modifiedDailyExpenseMonth, modifiedDailyExpenseYear);
  }, []);
  
  const doughnutChartData = {
    labels: expenseCategoryObj.categories.map(
      (item) => item.category
    ),
    datasets: [
      {
        data: expenseCategoryObj.categories.map(
          (item) => item.amount
        ),
        backgroundColor: [
          '#DADADA',
          '#EF4444',
          '#F59E0B',
          '#10B981',
          '#8B5CF6',
          '#4B4444',
        ],
        borderWidth: 0,
      },
    ],
  };

  const doughnuChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            return `${context.label}: RM ${context.raw.toFixed(2)}`;
          },
        },
      },
    },
  };

  const scatterChartData = {
    datasets: [
      {
        label: "Expenses",

        data: expenseList.map((expense) => ({
          x: moment(expense.expense_date).date(),
          y: Number(expense.amount),
        })),

        backgroundColor: "#6366F1",
        borderColor: "#6366F1",

        pointRadius: 4,
        pointHoverRadius: 10,
      },
    ],
  };

  const scatterChartOptions = {
    responsive: true,
    maintainAspectRatio: false,

    scales: {
      x: {
        type: "linear",

        title: {
          display: true,
          text: "Day of Month",
        },

        min: 1,
        max: 30,

        ticks: {
          stepSize: 1,
        },
      },

      y: {
        beginAtZero: true,

        title: {
          display: true,
          text: "Amount (MYR)",
        },

        ticks: {
          callback: (value) => `RM ${value}`,
        },
      },
    },

    plugins: {
      legend: {
        display: false,
      },

      tooltip: {
        callbacks: {
          title: () => "",

          label: (context) => {
            const expense = expenseList[context.dataIndex];

            return [
              `${expense.expense_type}`,
              `Date: ${moment(expense.expense_date).format(
                "DD MMM YYYY"
              )}`,
              `Amount: RM ${Number(expense.amount).toFixed(2)}`,
              `Notes: ${expense.notes || "-"}`,
            ];
          },
        },
      },
    },
  };


  return (
    <>
      <div className="row m-4">
        {monthlyData.map(obj => (
          <div className="col-3">
             <Card>
                <Card.Body>
                  <Card.Text>
                    {modifiedDate(obj.month)}
                  </Card.Text>
                  <Card.Title>MYR {obj.total}</Card.Title>
                </Card.Body>
              </Card>
          </div>
        ))}
      </div>
      <div className="row m-4">
        <div className="col-6">
            <Card>
              <Card.Header>
                <div className="row">
                  <div className="col-6">Data by category per month</div>
                  <div className="col-6 d-flex gap-2">
                    <input type="month" 
                      value={expenseCategoryMonth} 
                      className="form-control" 
                      onChange={(e) => setExpenseCategoryMonth(e.target.value)} />
                    <Button size="sm" onClick={handleCategoryByMonthSearch} variant="primary">
                      <i className="fa fa-search"></i>
                    </Button>
                  </div>
                </div>
              </Card.Header>
              <Card.Body>
                <div style={{ height: "350px" }}>
                  <Doughnut
                    data={doughnutChartData}
                    options={doughnuChartOptions}
                  />
                </div>
              </Card.Body>
            </Card>
        </div>
        <div className="col-6">
            <Card>
              <Card.Header>
                <div className="row">
                  <div className="col-6">Expenses per day</div>
                  <div className="col-6 d-flex gap-2">
                    <input type="month" 
                      value={dailyExpenseMonth} 
                      className="form-control" 
                      onChange={(e) => setDailyExpenseMonth(e.target.value)} />
                      <Button size="sm" 
                        onClick={handleDailyExpenseByMonthSearch} 
                        variant="primary">
                        <i className="fa fa-search"></i>
                      </Button>
                  </div>
                </div>
              </Card.Header>
              <Card.Body>
                <div style={{ height: "350px" }}>
                  <Scatter
                    data={scatterChartData}
                    options={scatterChartOptions}
                  />
                </div>
              </Card.Body>
            </Card>
        </div>
      </div>
    </>
  );
};

export default Home;
