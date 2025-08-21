import React, { Component } from "react";
import './Exercice05.css'
interface GenderState {
  gender: string;
  submittedGender: string;
}

class GenderForm extends Component<Record<string,never>, GenderState> {
  constructor(props: Record<string,never>) {
    super(props);
    this.state = {
      gender: "",
      submittedGender: ""
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ gender: event.target.value });
  };

  handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    this.setState({ submittedGender: this.state.gender });
  };

  render() {
    return (
      <form className="gender" onSubmit={this.handleSubmit}>
        <h3>
          Giới tính:{" "}
          {this.state.submittedGender ? this.state.submittedGender : ""}
        </h3>

        <label>
          <input
            type="radio"
            name="gender"
            value="Nam"
            checked={this.state.gender === "Nam"}
            onChange={this.handleChange}
          />
          Nam
        </label>
        <br />

        <label>
          <input
            type="radio"
            name="gender"
            value="Nữ"
            checked={this.state.gender === "Nữ"}
            onChange={this.handleChange}
          />
          Nữ
        </label>
        <br />

        <label>
          <input
            type="radio"
            name="gender"
            value="Khác"
            checked={this.state.gender === "Khác"}
            onChange={this.handleChange}
          />
          Khác
        </label>
        <br />

        <button type="submit">Submit</button>
      </form>
    );
  }
}

export default GenderForm;
