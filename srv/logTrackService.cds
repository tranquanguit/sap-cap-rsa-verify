service LogTrackService {
  function logData() returns {
    status  : String;
    logs    : array of {
      timestamp : String;
      action    : String;
      result    : String;
    };
  };
}
