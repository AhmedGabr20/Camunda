interface Props {
  status: string;
}

const StatusBadge = ({ status }: Props) => {
  return <span className="badge">{status}</span>;
};

export default StatusBadge;
