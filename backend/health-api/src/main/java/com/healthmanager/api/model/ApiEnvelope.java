package com.healthmanager.api.model;

public class ApiEnvelope<T> {
    private int code;
    private String message;
    private T data;
    private String requestId;

    public static <T> ApiEnvelope<T> ok(T data) {
        ApiEnvelope<T> envelope = new ApiEnvelope<>();
        envelope.setCode(0);
        envelope.setMessage("ok");
        envelope.setData(data);
        envelope.setRequestId("req-" + System.currentTimeMillis());
        return envelope;
    }

    public int getCode() {
        return code;
    }

    public void setCode(int code) {
        this.code = code;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public T getData() {
        return data;
    }

    public void setData(T data) {
        this.data = data;
    }

    public String getRequestId() {
        return requestId;
    }

    public void setRequestId(String requestId) {
        this.requestId = requestId;
    }
}
