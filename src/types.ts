// ── Matches backend: models/schedulerConfig.model.js ──
// Fields: type, time, id, name, date
export interface SchedulerConfig {
  _id: string;
  type: "interval" | "daily";
  time: string;
  id: string;
  name: string;
  status: string;
  date: { start: string; end: string } | false;
}

// ── Matches backend: models/reportStatus.model.js ──
// Fields: status, message, type, scheduleTime, name
export interface ReportStatus {
  _id: string;
  status: string;
  message: string;
  type: string;
  scheduleTime: string;
  name: string;
}

// ── Matches backend: models/reportData.model.js ──
// Fields: agentName, callInitiated, callEnded, callDuration, customerName, location
export interface ReportData {
  _id: string;
  agentName: string;
  callInitiated: string;
  callEnded: string;
  callDuration: string;
  customerName: string;
  location: string;
  createdAt: string;
  updatedAt: string;
}

// ── Credential types for upload destinations ──
export interface AwsCredentials {
  region: string;
  accessKeyId: string;
  secretAccessKey: string;
}

export interface SftpCredentials {
  host: string;
  port: string;
  username: string;
  password: string;
  path: string;
}

// ── Payload shape expected by POST /schedule/saveSchedulerConfig ──
// Backend route destructures: req.body.data.{id, name}
// Backend service reads: configData.data.{type, time, date, id, name}
//                        configData.uploadType
//                        configData.credentials
export interface SaveSchedulerPayload {
  data: {
    id: string;
    name: string;
    type: "interval" | "daily";
    time: string;
    date: {
      start: string;
      end: string;
    };
  };
  uploadType: "aws" | "sftp";
  credentials: AwsCredentials | SftpCredentials;
}
