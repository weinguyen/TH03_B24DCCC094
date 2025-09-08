type TaskProps = {
  task: string;
};

function Task({ task }: TaskProps) {
  return <li style={{ fontSize: "16px", margin: "4px 0" }}>{task}</li>;
}

export default Task;
