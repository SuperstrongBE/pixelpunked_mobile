import ProtonRNSDK, {LinkSession, ProtonLink} from "proton-react-native-sdk";

export class ProtonSDK {
  chainId: string;
  endpoints: string[];
  requestAccount: string;
  session: LinkSession;
  link: ProtonLink;

  constructor(chainId: string, endpoints: string[], requestAccount: string) {
    this.chainId =
      "71ee83bcf52142d61019d95f9cc5427ba6a0d7ff8accd9e2088ae2abeaf3d3dd";
    this.endpoints = ["https://testnet.protonchain.com"]; // Multiple for fault tolerance
    this.requestAccount = "rockerone"; // optional
    this.session = null;
    this.link = null;
  }

  async login() {
    const {session, link} = await ProtonRNSDK({
      linkOptions: {chainId: this.chainId, endpoints: this.endpoints},
      transportOptions: {
        requestAccount: this.requestAccount,
        getReturnUrl: () => "futureshitmobile://",
      },
    });

    this.link = link;
    this.session = session;

    return {auth: session.auth};
  }
}
