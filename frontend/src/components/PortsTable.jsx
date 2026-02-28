import { useState } from 'react';

export default function PortsTable({ ports }) {
    const [filter, setFilter] = useState('');

    const filteredPorts = ports.filter(p => 
        p.port.includes(filter) || 
        p.service.toLowerCase().includes(filter.toLowerCase())
    );

    return (
        <div className="table-card">
            <h3>Open Ports Table</h3>
            
            <div className="filter-container">
                <input
                    type="text"
                    placeholder="Filter by Port or Service"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="filter-input"
                />
            </div>

            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Port</th>
                            <th>Service</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredPorts.map((p, index) => (
                            <tr key={index}>
                                <td>{p.port}</td>
                                <td>
                                    <span className={`service-badge ${p.service === 'Unknown' ? 'unknown' : 'known'}`}>
                                        {p.service}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
