package com.example.deploycontrol.model;

public class EndpointStatus {
    private String path;
    private String method;
    private int status;
    private String description;

    public EndpointStatus() {}

    public EndpointStatus(String path, String method, int status, String description) {
        this.path = path;
        this.method = method;
        this.status = status;
        this.description = description;
    }

    public String getPath() {
        return path;
    }

    public void setPath(String path) {
        this.path = path;
    }

    public String getMethod() {
        return method;
    }

    public void setMethod(String method) {
        this.method = method;
    }

    public int getStatus() {
        return status;
    }

    public void setStatus(int status) {
        this.status = status;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
