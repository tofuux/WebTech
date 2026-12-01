import React, { Component } from "react";
import "./App.css";

class APP extends Component {
    constructor() {
        super();

        this.state = {
            issues: [],
            issue: "",
            status: "open"
        };
    }

    addissue(e) {
        e.preventDefault();

        if (this.state.issue.trim() === "") {
            return;
        }

        const newIssue = {
            id: this.state.issues.length + 1,
            issue: this.state.issue,
            status: this.state.status
        };

        this.setState({
            issues: [...this.state.issues, newIssue],
            issue: "",
            status: "open"
        });
    }

    render() {
        return (
            <div className="App">

                <header className="App-header">
                    <h1>Issue Tracker</h1>

                    <p>
                        Welcome to Issue Tracker Application
                    </p>
                </header>

                <h2>Issue Details</h2>

                <table border="1">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Issue</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {this.state.issues.map((issue) => (
                            <tr key={issue.id}>
                                <td>{issue.id}</td>
                                <td>{issue.issue}</td>
                                <td>{issue.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <h2>Add Issue</h2>

                <form onSubmit={(e) => this.addissue(e)}>

                    Issue:

                    <input
                        type="text"
                        value={this.state.issue}
                        onChange={(e) =>
                            this.setState({
                                issue: e.target.value
                            })
                        }
                        placeholder="Enter issue"
                        required
                    />

                    <br /><br />

                    Status:

                    <select
                        value={this.state.status}
                        onChange={(e) =>
                            this.setState({
                                status: e.target.value
                            })
                        }
                    >
                        <option value="open">open</option>
                        <option value="closed">closed</option>
                    </select>

                    <br /><br />

                    <button type="submit">
                        Add Issue
                    </button>

                </form>

            </div>
        );
    }
}

export default APP;
