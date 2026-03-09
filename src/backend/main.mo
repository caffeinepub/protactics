import Text "mo:core/Text";

actor {
  // Simple formation storage for saved layouts (optional persistence)
  // The main app state is client-side only via URL encoding
  
  public query func ping() : async Text {
    "pong"
  };
}
