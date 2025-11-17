import { useEffect, useState } from 'react';
import './App.css';
import Footer from './footer';
import Navbar from './components/navbar';

function App() {
    const [forecasts, setForecasts] = useState();

    useEffect(() => {
        populateWeatherData();
    }, []);

    const contents = forecasts === undefined
        ? <p><em>Loading... Please refresh once the ASP.NET backend has started. See <a href="https://aka.ms/jspsintegrationreact">https://aka.ms/jspsintegrationreact</a> for more details. fsfysigfauyfguy</em></p>
        : <table className="table table-striped" aria-labelledby="tableLabel">
            <thead>
                <tr>
                    <th>Date</th>
                    <th>Temp. (C)</th>
                    <th>Temp. (F)</th>
                    <th>Summary</th>
                </tr>
            </thead>
            <tbody>
                {forecasts.map(forecast =>
                    <tr key={forecast.date}>
                        <td>{forecast.date}</td>
                        <td>{forecast.temperatureC}</td>
                        <td>{forecast.temperatureF}</td>
                        <td>{forecast.summary}</td>
                    </tr>
                )}
            </tbody>
        </table>;

    return (
        <div className="min-h-screen flex flex-col">
            
        <Navbar />

      <main className="flex-grow px-4">
          <h1 id="tableLabel">Weather forecast</h1>
          <p>This component demonstrates fetching data from the server.</p>
          {contents}
          <p>This component demonstrates fetching data from the server.</p>
          {contents}
          <p>This component demonstrates fetching data from the server.</p>
          {contents}
          <p>This component demonstrates fetching data from the server.</p>
          {contents}
          <p>This component demonstrates fetching data from the server.</p>
          {contents}

          <p>This component demonstrates fetching data from the server.</p>
          {contents}
          <p>This component demonstrates fetching data from the server.</p>
          {contents}
          <p>This component demonstrates fetching data from the server.</p>
          {contents}
          <p>This component demonstrates fetching data from the server.</p>
          {contents}
          <p>This component demonstrates fetching data from the server.</p>
          {contents}
          <p>This component demonstrates fetching data from the server.</p>
          {contents}
          <p>This component demonstrates fetching data from the server.</p>
          {contents}
          <p>This component demonstrates fetching data from the server.</p>
          {contents}
          <p>This component demonstrates fetching data from the server.</p>
          {contents}
          <p>This component demonstrates fetching data from the server.</p>
          {contents}
          <p>This component demonstrates fetching data from the server.</p>
          {contents}
          <p>This component demonstrates fetching data from the server.</p>
          {contents}
          <p>This component demonstrates fetching data from the server.</p>
          {contents}
          <p>This component demonstrates fetching data from the server.</p>
          {contents}<p>This component demonstrates fetching data from the server.</p>
          {contents}
          
      </main>

      <Footer />

  </div>
        
    );
    
    async function populateWeatherData() {
        const response = await fetch('weatherforecast');
        if (response.ok) {
            const data = await response.json();
            setForecasts(data);
        }
    }
}

export default App;