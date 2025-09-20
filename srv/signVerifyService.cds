service SignVerifyService {
    action signData(data: String) returns String;
    action verifyData(data: String, signature: String) returns Boolean;
}