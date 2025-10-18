import {Mnemonic} from "@proton/mnemonic";
export interface AccountKeys {
  mnemonic: string;
  privateKey: string;
  publicKey: string;
}

export function generateKeys() {
  const mnemonic = new Mnemonic({
    numWords: 12,
  });
  const {privateKey, publicKey} = mnemonic.keyPairAtIndex(0);

  return {
    mnemonic: mnemonic.phrase,
    privateKey: privateKey.toString(),
    publicKey: publicKey.toString(),
  };
}
