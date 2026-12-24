import axios from "axios";

const PINATA_PIN_FILE_URL = "https://api.pinata.cloud/pinning/pinFileToIPFS";
const DEFAULT_GATEWAY = "https://gateway.pinata.cloud/ipfs";

const getPinataAuthHeaders = () => {
  const jwt = process.env.REACT_APP_PINATA_JWT;
  const apiKey = process.env.REACT_APP_PINATA_API_KEY;
  const secretKey = process.env.REACT_APP_PINATA_SECRET_API_KEY;

  if (jwt && jwt.trim() && !jwt.includes("your_pinata")) {
    return { Authorization: `Bearer ${jwt.trim()}` };
  }

  if (
    apiKey &&
    secretKey &&
    apiKey.trim() &&
    secretKey.trim() &&
    !apiKey.includes("your_pinata") &&
    !secretKey.includes("your_pinata")
  ) {
    return {
      pinata_api_key: apiKey.trim(),
      pinata_secret_api_key: secretKey.trim(),
    };
  }

  return null;
};

/**
 * Returns true when Pinata credentials (JWT or API key + secret) are configured.
 */
export const isPinataConfigured = () => getPinataAuthHeaders() !== null;

/**
 * Uploads a File object to IPFS via Pinata and returns `{ cid, ipfsUrl, gatewayUrl }`.
 */
export const uploadFileToPinata = async (file, onProgress) => {
  const authHeaders = getPinataAuthHeaders();
  if (!authHeaders) {
    throw new Error(
      "Pinata API credentials are missing. Add REACT_APP_PINATA_API_KEY and REACT_APP_PINATA_SECRET_API_KEY (or REACT_APP_PINATA_JWT) to client/.env."
    );
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append(
    "pinataMetadata",
    JSON.stringify({
      name: file.name,
    })
  );

  const response = await axios.post(PINATA_PIN_FILE_URL, formData, {
    maxBodyLength: Infinity,
    headers: {
      ...authHeaders,
      "Content-Type": "multipart/form-data",
    },
    onUploadProgress: (progressEvent) => {
      if (onProgress && progressEvent.total) {
        const percent = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        onProgress(percent);
      }
    },
  });

  const cid = response.data.IpfsHash;
  return {
    cid,
    ipfsUrl: `ipfs://${cid}`,
    gatewayUrl: getGatewayUrl(`ipfs://${cid}`),
  };
};

/**
 * Converts an `ipfs://<cid>` URI, raw CID, or HTTP URL into a Pinata gateway URL.
 */
export const getGatewayUrl = (value) => {
  if (!value) return "";
  const gatewayBase = (
    process.env.REACT_APP_PINATA_GATEWAY || DEFAULT_GATEWAY
  ).replace(/\/+$/, "");

  if (value.startsWith("ipfs://")) {
    return `${gatewayBase}/${value.slice(7)}`;
  }
  if (value.startsWith("http://") || value.startsWith("https://")) {
    return value;
  }
  return `${gatewayBase}/${value}`;
};
