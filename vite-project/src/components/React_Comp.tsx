import { Component } from "react";

interface MessageState {
  message: string;
}

class Message extends Component<Record<string, never>, MessageState> {
  constructor(props: Record<string, never>) {
    super(props);
    this.state = {
      message: "Học code để đi làm",
    };
  }
  changeMessage = () => {
    this.setState({
      message: "Học code sẽ thành công. Cố lên!!!",
    });
  };
  shouldComponentUpdate() {
    return false;
  }

  render() {
    return (
      <div>
        <h2>{this.state.message}</h2>
        <button onClick={this.changeMessage}>Change state</button>
      </div>
    );
  }
}

export default Message;
